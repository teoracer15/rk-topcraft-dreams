import { localeFromPath } from "./locales";
import { PHONE_LINK } from "./site-contact";

const id = "G-JH7835G5Y5";
const origin = "https://rktopcraft.com";
const projectPath =
  /^\/(?:es\/|de\/|ru\/)?projects\/(la-roca-de-san-diego|la-paloma|valle-romano|villa-aileens|estepona-apartment)$/;
const staticPath =
  /^\/(?:es|de|ru)?$|^\/(?:es\/|de\/|ru\/)?(?:projects|legal\/(?:privacy|cookies|notice))$/;
const brochure = /^\/projects\/(la-roca-de-san-diego|la-paloma)-(en|es|de|ru)\.pdf$/;
const disabledKey = `ga-disable-${id}` as const;
type AnalyticsWindow = Window & { dataLayer?: IArguments[]; [disabledKey]?: boolean };
type Action = "generate_lead" | "whatsapp_click" | "phone_click" | "file_download" | "page_view";
let active = false;
let loaded = false;
let lastPage = "";
let validUntil = 0;

// The Google tag consumes the arguments object for each gtag command.
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params -- gtag.js distinguishes IArguments from arrays.
  (window as AnalyticsWindow).dataLayer?.push(arguments);
}

function pageDetails(pathname = location.pathname) {
  const path = pathname.replace(/\/$/, "") || "/";
  const project = projectPath.exec(path)?.[1];
  if (!project && !staticPath.test(path)) return;
  return {
    page_location: origin + path,
    page_referrer: "",
    page_title: document.title,
    site_language: localeFromPath(path),
    ...(project ? { project } : {}),
  };
}

// Basic consent mode. No tag or network requests on previews or until opt-in.
export function setAnalytics(expires: number) {
  validUntil = expires;
  if (location.origin !== origin) return;
  const w = window as AnalyticsWindow;
  if (expires <= Date.now()) {
    active = false;
    lastPage = "";
    w[disabledKey] = true;
    if (loaded) gtag("consent", "update", { analytics_storage: "denied" });
    try {
      for (const name of ["_ga", "_ga_" + id.slice(2)]) {
        for (const scope of ["", "; Domain=rktopcraft.com"]) {
          document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax" + scope;
        }
      }
    } catch {
      // Some browser privacy settings block access to cookies entirely.
    }
    return;
  }
  if (active) return;
  const page = pageDetails();
  if (!page) return;
  w[disabledKey] = false;
  active = true;
  if (!loaded) {
    loaded = true;
    w.dataLayer ??= [];
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("consent", "update", { analytics_storage: "granted" });
    // Apply defaults before bootstrap, which can auto-send the raw URL before config.
    const defaults = {
      page_location: page.page_location,
      page_referrer: "",
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 180 * 86400,
      cookie_update: false,
      cookie_flags: "SameSite=Lax;Secure",
    };
    gtag("set", defaults);
    gtag("js", new Date());
    gtag("config", id, { ...defaults, ...page });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  } else {
    gtag("consent", "update", { analytics_storage: "granted" });
  }
}

function track(event: Action, file?: string, pathname?: string) {
  if (!active || Date.now() >= validUntil) return;
  const page = pageDetails(pathname);
  if (!page) return;
  if (event === "page_view") {
    if (page.page_location === lastPage) return;
    lastPage = page.page_location;
  }
  gtag("event", event, {
    send_to: id,
    ...page,
    ...(file ? { file_name: file, file_extension: "pdf" } : {}),
  });
}

export function trackPage(pathname: string) {
  track("page_view", undefined, pathname);
}

export function trackSavedEnquiry() {
  // A blocked tag must never turn a saved lead into a failed enquiry.
  try {
    track("generate_lead");
  } catch {
    /* Analytics is optional. */
  }
}

export function trackLink(event: MouseEvent) {
  if (!active || event.defaultPrevented || !(event.target instanceof Element)) return;
  const link = event.target.closest("a");
  if (!(link instanceof HTMLAnchorElement)) return;
  if (link.origin === "https://wa.me") track("whatsapp_click");
  else if (link.href === PHONE_LINK) track("phone_click");
  else if (link.origin === origin && brochure.test(link.pathname)) {
    track("file_download", link.pathname.split("/").pop());
  }
}
