import { notFound } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { CurrentProject } from "@/data/current-projects";
import { translate } from "./language";
import { languages, localizedPath, localePrefix, siteOrigin, type Lang } from "./locales";
import { CONTACT_EMAIL, PHONE_LINK } from "./site-contact";

const requestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

function language(code: string | undefined) {
  return languages.find((lang) => localePrefix(lang) === code);
}

export function requireLanguage({ params }: { params: { lang?: string } }) {
  if (!language(params.lang)) throw notFound();
}

const copy = {
  en: {
    home: "RK Topcraft — Luxury Villa Construction & Renovation, Costa del Sol",
    description:
      "RK Topcraft builds and renovates homes on the Costa del Sol. Explore villa construction in Sotogrande and Manilva and apartment renovation in Estepona.",
    projects: "Current construction and renovation projects",
    overview:
      "Explore five RK Topcraft projects on the Costa del Sol, from architectural renders and excavation to villa construction and apartment renovation.",
  },
  es: {
    home: "RK Topcraft — Construcción de villas de lujo y reformas en la Costa del Sol",
    description:
      "RK Topcraft construye y reforma viviendas en la Costa del Sol. Descubre nuestras villas en Sotogrande y Manilva y la reforma de un piso en Estepona.",
    projects: "Proyectos de construcción y reforma en curso",
    overview:
      "Descubre cinco proyectos de RK Topcraft en la Costa del Sol, desde los diseños y la excavación hasta la construcción de villas y la reforma de un piso.",
  },
  de: {
    home: "RK Topcraft — Bau und Renovierung von Luxusvillen an der Costa del Sol",
    description:
      "RK Topcraft baut und renoviert Häuser an der Costa del Sol. Entdecken Sie Villen in Sotogrande und Manilva und eine Wohnungssanierung in Estepona.",
    projects: "Aktuelle Bau- und Renovierungsprojekte",
    overview:
      "Fünf Projekte von RK Topcraft an der Costa del Sol, vom Entwurf und Erdaushub bis zum Villenbau und zur Wohnungssanierung.",
  },
  ru: {
    home: "RK Topcraft — Строительство и ремонт элитных вилл на Коста-дель-Соль",
    description:
      "RK Topcraft строит и ремонтирует дома на Коста-дель-Соль. Посмотрите наши виллы в Сотогранде и Манильве и ремонт квартиры в Эстепоне.",
    projects: "Текущие проекты строительства и ремонта",
    overview:
      "Пять проектов RK Topcraft на Коста-дель-Соль от визуализаций и земляных работ до строительства вилл и ремонта квартиры.",
  },
} satisfies Record<Lang, Record<string, string>>;

export function missingPage() {
  return { meta: [{ title: "404 — RK Topcraft" }, { name: "robots", content: "noindex" }] };
}

const sharePhotos: Record<string, [string, string]> = {
  home: ["Architectural render", "Villa at sunset"],
  projects: ["Architectural render", "Seaside bedroom"],
  "la-roca-de-san-diego": ["Architectural render", "Pool at dusk"],
  "la-paloma": ["Architectural render", "Villa, garden and pool"],
  "valle-romano": ["Architectural render", "Poolside exterior"],
  "villa-aileens": ["Construction progress", "Excavation and site layout markings"],
  "estepona-apartment": ["Construction progress", "Kitchen renovation (retouched)"],
};

export function pageHead(code: string | undefined, page: "home" | "projects" | CurrentProject) {
  const lang = language(code);
  if (!lang) return missingPage();
  const origin = siteOrigin(requestOrigin());
  const path = page === "home" ? "/" : page === "projects" ? "/projects" : "/projects/" + page.slug;
  const url = origin + localizedPath(lang, path);
  const words = copy[lang];
  const key = typeof page === "string" ? page : page.slug;
  const imageKey = Object.hasOwn(sharePhotos, key) ? key : "projects";
  const imageUrl = origin + "/share/" + imageKey + ".jpg";
  const imageAlt = sharePhotos[imageKey].map((label) => translate(lang, label)).join(" · ");
  const title =
    page === "home"
      ? words.home
      : (page === "projects"
          ? words.projects
          : translate(lang, page.name) + " · " + translate(lang, page.type)) + " — RK Topcraft";
  const description =
    page === "home"
      ? words.description
      : page === "projects"
        ? words.overview
        : translate(lang, page.summary);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: typeof page === "string" ? "website" : "article" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "RK Topcraft" },
      { property: "og:image", content: imageUrl },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [
      { rel: "canonical", href: url },
      ...languages.map((locale) => ({
        rel: "alternate",
        hrefLang: locale,
        href: origin + localizedPath(locale, path),
      })),
      { rel: "alternate", hrefLang: "x-default", href: origin + path },
    ],
    scripts:
      page === "home"
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": origin + "/#organization",
                name: "RK Topcraft",
                legalName: "RK TOPCRAFT S.L.",
                taxID: "B75276881",
                url: origin + "/",
                telephone: PHONE_LINK.slice(4),
                email: CONTACT_EMAIL,
                areaServed: "Costa del Sol, Spain",
                description,
              }).replaceAll("<", "\\u003c"),
            },
          ]
        : [],
  };
}
