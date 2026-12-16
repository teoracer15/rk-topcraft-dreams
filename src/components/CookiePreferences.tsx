import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language";
import { legal } from "@/lib/legal";
import { setAnalytics, trackLink, trackPage } from "@/lib/analytics";

const copy = {
  en: {
    title: "Analytics cookies",
    body: "May RK Topcraft use Google Analytics to measure visits, downloads and enquiries? Change your choice in the footer.",
    accept: "Accept",
    reject: "Reject",
    settings: "Cookie settings",
    on: "Accepted",
    off: "Rejected",
  },
  es: {
    title: "Cookies de análisis",
    body: "¿Puede RK Topcraft usar Google Analytics para medir visitas, descargas y consultas? Puedes cambiar tu elección al pie de página.",
    accept: "Aceptar",
    reject: "Rechazar",
    settings: "Configurar cookies",
    on: "Aceptadas",
    off: "Rechazadas",
  },
  de: {
    title: "Analyse-Cookies",
    body: "Darf RK Topcraft mit Google Analytics Besuche, Downloads und Anfragen messen? Sie können Ihre Wahl in der Fußzeile ändern.",
    accept: "Akzeptieren",
    reject: "Ablehnen",
    settings: "Cookie-Einstellungen",
    on: "Akzeptiert",
    off: "Abgelehnt",
  },
  ru: {
    title: "Аналитические cookie",
    body: "Разрешить RK Topcraft считать посещения, скачивания и обращения через Google Analytics? Изменить выбор можно внизу страницы.",
    accept: "Принять",
    reject: "Отклонить",
    settings: "Настройки cookie",
    on: "Приняты",
    off: "Отклонены",
  },
};

const key = "rk-consent-v1";
const lifetime = 180 * 86400 * 1000;
type Preference = { allowed: boolean; expires: number };

function readChoice(): Preference | null {
  try {
    const choice = JSON.parse(localStorage.getItem(key) ?? "null");
    if (
      typeof choice?.allowed === "boolean" &&
      Number.isSafeInteger(choice.expires) &&
      choice.expires > Date.now() &&
      choice.expires <= Date.now() + lifetime
    )
      return choice;
    if (choice !== null) localStorage.removeItem(key);
  } catch {
    /* No persistent storage available. */
  }
  return null;
}

export function CookiePreferences() {
  const { lang, locale } = useLanguage();
  const pathname = useRouterState({
    select: (state) => state.resolvedLocation?.pathname ?? state.location.pathname,
  });
  const labels = copy[lang];
  const [choice, setChoice] = useState<Preference | null | undefined>();
  const [editing, setEditing] = useState(false);
  const control = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const policyPage = pathname.includes("/legal/");
  const visible = editing || (choice === null && !policyPage);

  useEffect(() => {
    const sync = () => setChoice(readChoice());
    const changed = (event: StorageEvent) => {
      if (event.key === key || event.key === null) sync();
    };
    sync();
    window.addEventListener("storage", changed);
    window.addEventListener("pageshow", sync);
    document.addEventListener("click", trackLink);
    return () => {
      window.removeEventListener("storage", changed);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("click", trackLink);
    };
  }, []);

  useEffect(() => {
    if (!choice) return;
    const expires = choice.expires;
    let timer: number;
    function checkExpiry() {
      const remaining = expires - Date.now();
      if (remaining <= 0) setChoice(readChoice());
      else timer = window.setTimeout(checkExpiry, Math.min(remaining, 86400000));
    }
    checkExpiry();
    return () => window.clearTimeout(timer);
  }, [choice]);

  useEffect(() => {
    if (choice === undefined) return;
    setAnalytics(choice?.allowed ? choice.expires : 0);
    if (!choice?.allowed) return;
    // Let the route title settle. Browser history can lag behind a client-side navigation.
    const frame = requestAnimationFrame(() => trackPage(pathname));
    return () => cancelAnimationFrame(frame);
  }, [choice, pathname]);

  useEffect(() => {
    if (editing) panel.current?.focus({ preventScroll: true });
  }, [editing]);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    const root = document.documentElement.style;
    const observer = new ResizeObserver(() => {
      root.setProperty("--rk-cookie-space", element.offsetHeight + 32 + "px");
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.removeProperty("--rk-cookie-space");
    };
  }, [visible]);

  function choose(allowed: boolean) {
    const next = { allowed, expires: Date.now() + lifetime };
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* Keep this choice in memory for the current page. */
    }
    setChoice(next);
    if (editing) control.current?.focus({ preventScroll: true });
    setEditing(false);
  }

  return (
    <>
      <button
        ref={control}
        type="button"
        className="py-3 underline underline-offset-4"
        aria-expanded={visible}
        onClick={() => setEditing(true)}
      >
        {labels.settings}
      </button>
      {visible && (
        <aside
          ref={panel}
          tabIndex={-1}
          aria-labelledby="cookie-title"
          onKeyDown={(e) => {
            if (e.key === "Escape" && editing) {
              setEditing(false);
              control.current?.focus();
            }
          }}
          className="fixed inset-x-3 bottom-3 z-[45] mx-auto max-h-[80dvh] max-w-4xl overflow-auto border border-ink/15 border-t-2 border-t-clay bg-ivory px-4 py-3 text-ink shadow-xl sm:inset-x-6 sm:bottom-6 sm:px-7 sm:py-5"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
            <div className="flex-1">
              <h2 id="cookie-title" className="font-serif text-xl sm:text-2xl">
                {labels.title}
                {choice && (
                  <span className="ml-3 font-sans text-xs">
                    · {choice.allowed ? labels.on : labels.off}
                  </span>
                )}
              </h2>
              <p className="mt-1 text-sm leading-5 sm:leading-relaxed">
                {labels.body}{" "}
                <Link
                  to="/{-$lang}/legal/$document"
                  params={{ lang: locale, document: "cookies" }}
                  className="underline underline-offset-2"
                  onClick={() => setEditing(false)}
                >
                  {legal[lang].titles.cookies}
                </Link>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 md:w-64">
              {[false, true].map((value) => (
                <button
                  type="button"
                  key={String(value)}
                  onClick={() => choose(value)}
                  className="min-h-12 border border-ink bg-ink px-2 py-2 text-sm font-medium text-ivory transition-colors hover:bg-ivory hover:text-ink"
                >
                  {value ? labels.accept : labels.reject}
                </button>
              ))}
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
