import { localePrefix } from "@/lib/locales";
import { pageHead, requireLanguage } from "@/lib/seo";
import { LanguageMenu } from "@/components/Language";
import { useLanguage, type Lang } from "@/lib/language";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Building2,
  Hammer,
  Waves,
  ClipboardCheck,
  ShieldCheck,
  MapPin,
  Languages,
  Award,
  Phone,
  Mail,
  MessageCircle,
  Menu,
  X,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import heroVilla from "@/assets/gr/villa-hero.jpg.asset.json";
import hillside from "@/assets/gr/villa-51.jpg.asset.json";
import v66 from "@/assets/gr/villa-66.jpg.asset.json";
import v59 from "@/assets/gr/villa-59.jpg.asset.json";
import v27 from "@/assets/gr/villa-27.jpg.asset.json";
import v50 from "@/assets/gr/villa-50.jpg.asset.json";
import ronda1 from "@/assets/ronda/ronda-1.jpg.asset.json";
import ronda2 from "@/assets/ronda/ronda-2.jpg.asset.json";
import beforeReno from "@/assets/renovation/before-renovation.png.asset.json";
import { CurrentProjectsCarousel } from "@/components/CurrentProjectsCarousel";
import { FEATURED_PROJECTS } from "@/data/featured-gallery";
import { FeaturedGallery } from "@/components/FeaturedGallery";

export const Route = createFileRoute("/{-$lang}/")({
  beforeLoad: ({ params }) => requireLanguage({ params }),
  head: ({ params }) => pageHead(params.lang, "home"),
  component: Home,
});

import { CONTACT_EMAIL, PHONE, PHONE_LINK, whatsappLink } from "@/lib/site-contact";

const NAV = [
  { id: "current-projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

/* ---------- Copy dictionary (translation-ready structure) ---------- */

const COPY = {
  en: {
    heroSub: "Villa construction and renovations on the Costa del Sol.",
    ctaVisit: "Request a free site visit",
  },
  es: {
    heroSub: "Construcción de villas y reformas en la Costa del Sol.",
    ctaVisit: "Solicite una visita gratuita",
  },
  de: {
    heroSub: "Villenbau und Renovierungen an der Costa del Sol.",
    ctaVisit: "Kostenlosen Besichtigungstermin anfragen",
  },
  ru: {
    heroSub: "Строительство вилл и ремонт на Коста-дель-Соль.",
    ctaVisit: "Заказать бесплатный выезд",
  },
} as const;

/* ---------- Root ---------- */

function Home() {
  const { lang, t } = useLanguage();
  useReveal();
  return (
    <div className="min-h-screen bg-background text-ink selection:bg-clay selection:text-ivory">
      <Header lang={lang} />
      <main>
        <Hero lang={lang} />
        <Services />
        <Process />
        <RondaTeaser />
        <CurrentProjectsTeaser />
        <section id="about-projects" className="bg-teal-deep text-ivory">
          <div className="mx-auto grid max-w-7xl gap-5 px-6 py-12 md:grid-cols-2 md:px-10">
            <h2 className="font-serif text-4xl">{t("About the projects")}</h2>
            <p className="leading-relaxed">
              {t(
                "La Roca and La Paloma are for sale. Valle Romano, Villa Aileens and Estepona Apartment are private commissions for individual clients.",
              )}
            </p>
          </div>
        </section>
        <Projects />
        <WhyStats />
        <BeforeAfter />
        <Testimonials />
        <ContactCTA />
        <FAQ />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------- Reveal on scroll ---------- */

function useReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document
        .querySelectorAll<HTMLElement>(".reveal")
        .forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Header ---------- */

function useScrollSpy() {
  const [active, setActive] = useState<string>("top");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return { active, scrolled };
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el)
    el.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  history.replaceState(history.state, "", `#${id}`);
}

function Header({ lang }: { lang: Lang }) {
  const { t } = useLanguage();
  const { active, scrolled } = useScrollSpy();
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ivory/85 backdrop-blur-md border-b border-border/70 py-1"
          : "bg-transparent py-2"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          onClick={(e) => handleClick(e, "top")}
          className={`flex flex-col leading-none py-3 transition-colors ${solid ? "text-ink" : "text-ivory"}`}
        >
          <span className="font-serif text-2xl tracking-tight">RK Topcraft</span>
        </a>

        <nav className="hidden xl:flex items-center gap-6 xl:gap-9 text-[0.68rem] uppercase tracking-[0.24em]">
          {NAV.map((n) => {
            const isActive = active === n.id;
            const base = solid ? "text-ink/70 hover:text-ink" : "text-ivory/85 hover:text-ivory";
            const activeCls = solid ? "text-clay" : "text-clay-soft";
            return (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => handleClick(e, n.id)}
                className={`group relative py-2 transition ${isActive ? activeCls : base}`}
              >
                {t(n.label)}
                <span
                  className={`absolute left-0 -bottom-0.5 h-px bg-clay transition-all duration-500 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <LangSwitcher lang={lang} solid={solid} />
          <a
            href={whatsappLink(t("Hello RK Topcraft, I’d like to discuss a project."))}
            target="_blank"
            rel="noreferrer"
            className={`hidden shrink-0 whitespace-nowrap md:inline-flex items-center gap-2 border px-4 py-2 text-[0.68rem] uppercase tracking-[0.16em] transition ${
              solid
                ? "border-ink/30 text-ink hover:bg-clay hover:border-clay hover:text-ivory"
                : "border-ivory/40 text-ivory hover:bg-clay hover:border-clay"
            }`}
          >
            {PHONE}
          </a>
          <button
            aria-label={t(open ? "Close menu" : "Open menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className={`xl:hidden inline-flex h-10 w-10 items-center justify-center transition-colors ${solid ? "text-ink" : "text-ivory"}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`xl:hidden overflow-hidden bg-ivory text-ink border-t border-border transition-[max-height,opacity] duration-300 ${open ? "max-h-[640px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="flex flex-col divide-y divide-border px-6 py-2">
          <div className="flex items-center justify-between md:hidden">
            {t("Language")}
            <LanguageMenu />
          </div>
          {NAV.map((n) => {
            return (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => handleClick(e, n.id)}
                className={`flex items-center justify-between py-4 text-sm uppercase tracking-[0.22em] transition ${active === n.id ? "text-clay" : "text-ink"}`}
              >
                {t(n.label)}
                <ArrowUpRight className="h-4 w-4 opacity-40" />
              </a>
            );
          })}
          <a
            href={whatsappLink(t("Hello RK Topcraft, I’d like to discuss a project."))}
            target="_blank"
            rel="noreferrer"
            className="mt-4 mb-4 inline-flex items-center justify-center gap-2 bg-clay px-5 py-3 text-xs uppercase tracking-[0.22em] text-ivory"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp {PHONE}
          </a>
        </nav>
      </div>
    </header>
  );
}

function LangSwitcher({ lang, solid }: { lang: Lang; solid: boolean }) {
  const { t } = useLanguage();
  // Browsers don't send the section fragment to the server.
  const hydrated = useHydrated();
  const langs: { id: Lang; label: string; flag: string }[] = [
    { id: "en", label: "EN", flag: "🇬🇧" },
    { id: "es", label: "ES", flag: "🇪🇸" },
    { id: "de", label: "DE", flag: "🇩🇪" },
    { id: "ru", label: "RU", flag: "🇷🇺" },
  ];
  return (
    <div
      className={`hidden md:flex items-center gap-1 text-[0.65rem] tracking-[0.2em] ${solid ? "text-ink/70" : "text-ivory/80"}`}
    >
      {langs.map((l, i) => (
        <Link
          key={l.id}
          to="/{-$lang}"
          params={{ lang: localePrefix(l.id) }}
          hrefLang={l.id}
          search
          hash={hydrated ? true : undefined}
          resetScroll={false}
          hashScrollIntoView={false}
          aria-current={lang === l.id ? "page" : undefined}
          className={`px-1.5 py-1 transition ${lang === l.id ? "text-clay" : "hover:text-clay"}`}
          aria-label={t("Language") + " " + l.label}
        >
          {l.label}
          {i < langs.length - 1 && <span className="ml-1 opacity-40">/</span>}
        </Link>
      ))}
    </div>
  );
}

/* ---------- Hero ---------- */

const magnetic = {
  onPointerMove(event: React.PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const link = event.currentTarget;
    const box = link.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 12;
    const y = ((event.clientY - box.top) / box.height - 0.5) * 8;
    link.style.translate = x + "px " + y + "px";
  },
  onPointerLeave(event: React.PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.translate = "";
  },
};

function Hero({ lang }: { lang: Lang }) {
  const { t } = useLanguage();
  const c = COPY[lang];
  return (
    <section
      id="top"
      className="relative isolate grid min-h-[min(90svh,840px)] w-full place-items-center overflow-hidden bg-teal-deep px-6 pb-14 pt-24 text-center md:px-10"
    >
      <img
        src={heroVilla.url}
        alt=""
        fetchPriority="high"
        className="rk-hero-image absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] sm:object-center"
      />
      <div aria-hidden className="rk-hero-shade absolute inset-0 -z-10" />
      <div className="mx-auto max-w-4xl text-ivory">
        <h1 className="rk-hero-wordmark font-serif text-[clamp(3.2rem,10vw,9rem)] leading-[1.05] tracking-[-0.05em]">
          RK Topcraft
        </h1>
        <div className="rk-hero-details">
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ivory/90 md:mt-6 md:text-lg">
            {c.heroSub}
          </p>
          <a
            href={whatsappLink(t("Hello RK Topcraft, I’d like to arrange a free site visit."))}
            {...magnetic}
            target="_blank"
            rel="noreferrer"
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-3 bg-clay px-6 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-teal-deep transition-colors hover:bg-clay-soft"
          >
            {c.ctaVisit}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services (expanding panels) ---------- */

const services = [
  {
    icon: Building2,
    title: "Luxury Villa Construction",
    desc: "Turn-key bespoke villas delivered from technical project to keys — phase control, quality assurance, and a single point of responsibility.",
    img: v66.url,
    cta: "Start a build",
  },
  {
    icon: Hammer,
    title: "Renovations & Upgrades",
    desc: "Full and partial reforms for villas, apartments and rental properties — structural work, interiors and finishes held to the same standard.",
    img: v50.url,
    cta: "Plan a renovation",
  },
  {
    icon: Waves,
    title: "Pools & Outdoor Living",
    desc: "Pools, terraces, pergolas and gardens — engineered for the Mediterranean climate and designed for the way you actually live outdoors.",
    img: v59.url,
    cta: "Design outdoors",
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    desc: "Licences, permits, architects, engineers and trades coordinated in one plan — with clear reporting, honest budgeting, and no surprises.",
    img: v27.url,
    cta: "Manage my project",
  },
];

function Services() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20 scroll-mt-24">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end reveal">
        <div>
          <p className="eyebrow">{t("Core Services")}</p>
          <h2 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">
            {t("What we build.")}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          {t(
            "Four disciplines, one team. Every project is delivered end-to-end so quality, timeline and budget stay in the same hands.",
          )}
        </p>
      </div>

      {/* Desktop: horizontal expanding panels */}
      <div className="mt-16 hidden lg:flex h-[520px] gap-2 reveal">
        {services.map((s, i) => {
          const isActive = active === i;
          return (
            <button
              key={s.title}
              onClick={() => scrollTo("contact")}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative overflow-hidden text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? "flex-[3.2]" : "flex-[0.9]"}`}
              aria-expanded={isActive}
            >
              <img
                src={s.img}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${isActive ? "scale-105 opacity-80" : "scale-110 opacity-40 grayscale"}`}
              />
              <div
                className={`absolute inset-0 transition ${isActive ? "bg-gradient-to-t from-teal-deep/95 via-teal-deep/40 to-transparent" : "bg-teal-deep/80"}`}
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                  <s.icon className="h-8 w-8 text-clay-soft" strokeWidth={1.25} />
                  <span className="font-serif text-sm text-ivory/70">0{i + 1}</span>
                </div>
                <div>
                  <h3
                    className={`font-serif leading-tight text-ivory transition-all duration-500 ${isActive ? "text-3xl" : "text-lg [writing-mode:vertical-rl] [transform:rotate(180deg)] whitespace-nowrap"}`}
                  >
                    {t(s.title)}
                  </h3>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${isActive ? "max-h-64 mt-4 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <p className="text-sm leading-relaxed text-ivory/85 max-w-md">{t(s.desc)}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.24em] text-clay-soft border-b border-clay-soft/50 pb-1">
                      {t(s.cta)} <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile / tablet: stacked cards */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
        {services.map((s, i) => (
          <article
            key={s.title}
            className="group relative overflow-hidden bg-teal-deep min-h-[340px] reveal"
          >
            <img
              src={s.img}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-700 group-hover:scale-105 group-hover:opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-deep via-teal-deep/70 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <s.icon className="h-8 w-8 text-clay-soft" strokeWidth={1.25} />
                <span className="font-serif text-sm text-ivory/70">0{i + 1}</span>
              </div>
              <div>
                <h3 className="font-serif text-2xl leading-tight text-ivory">{t(s.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">{t(s.desc)}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Company credentials ---------- */

const pillars = [
  {
    icon: Award,
    num: 13,
    suffix: "+",
    label: "Years on the coast",
    note: "Residential and complex works delivered end-to-end.",
  },
  {
    icon: ShieldCheck,
    num: 100,
    suffix: "%",
    label: "Licensed & insured",
    note: "Full project responsibility. Licence No. B75276881.",
  },
  {
    icon: MapPin,
    num: 5,
    suffix: "",
    label: "Costa del Sol areas",
    note: "Sotogrande · Marbella · Estepona · Mijas · Benalmádena.",
  },
  {
    icon: Languages,
    num: 4,
    suffix: "",
    label: "Languages spoken",
    note: "English · Spanish · German · Russian — full-cycle support.",
  },
];

function WhyStats() {
  const { t } = useLanguage();
  return (
    <section
      id="why"
      aria-label={t("About RK Topcraft")}
      className="border-y border-border/60 bg-ivory"
    >
      <h2 className="mx-auto max-w-7xl px-6 pt-12 font-serif text-4xl md:px-10">
        {t("About RK Topcraft")}
      </h2>
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 md:gap-8 md:px-10 md:py-14">
        {pillars.map(({ icon: Icon, num, suffix, label, note }) => (
          <li key={label} className="border-t border-border pt-4">
            <Icon aria-hidden="true" className="size-5 text-ink/70" strokeWidth={1.5} />
            <p className="mt-3 font-serif text-4xl leading-none text-teal">
              {num}
              {suffix}
            </p>
            <p className="mt-2 text-sm font-medium text-ink">{t(label)}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(note)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Process ---------- */

const phases = [
  {
    title: "Initial Analysis",
    desc: "We walk the plot with you and agree on your priorities, budget and what the site allows.",
    image: "hillside",
  },
  {
    title: "Concept Design",
    desc: "We explore how the rooms connect, where the light falls and which views to frame.",
    image: "valle-poolside",
  },
  {
    title: "Licences & Permits",
    desc: "We coordinate the technical drawings and follow your permit application through the local authority.",
    image: "plan",
  },
  {
    title: "Construction",
    desc: "We coordinate the trades, check the work on site and keep you informed as the build progresses.",
    image: "r085",
  },
  {
    title: "Handover",
    desc: "We walk through your home together, test the systems and hand over the keys and documents.",
    image: "r019",
  },
  {
    title: "Aftercare",
    desc: "After you move in, we stay available for questions and follow up on any finishing details.",
    image: "valle-living",
  },
].map(({ image, ...step }) => {
  if (image === "hillside")
    return {
      ...step,
      url: hillside.url,
      project: "La Roca",
      kind: "Site photograph",
      caption: "Site overview with tower crane",
    };
  const project = FEATURED_PROJECTS.find((item) => item.photos.some((p) => p.id === image));
  const photo = project?.photos.find((p) => p.id === image);
  return {
    ...step,
    url: photo?.large ?? "/projects/valle-plan.png",
    project: project?.name ?? "Valle Romano",
    kind: photo?.kind ?? "Ground floor plan",
    caption: photo?.caption ?? "Ground floor plan",
  };
});

function Process() {
  const { t } = useLanguage();
  const [current, choose] = useState(0);
  const [last, remember] = useState<number | null>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const start = useRef<{ x: number; y: number } | null>(null);
  const phase = phases[current];
  function go(i: number) {
    const next = (i + phases.length) % phases.length;
    if (next !== current) {
      remember(current);
      choose(next);
    }
  }
  return (
    <section id="process" className="scroll-mt-24 bg-teal text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="build-head">
          <div>
            <p className="eyebrow text-clay-soft">{t("The Process")}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              {t("Six phases.")} <em className="text-clay-soft">{t("One team.")}</em>
            </h2>
          </div>
        </div>
        <div className="build-body">
          <div className="build-list" role="group" aria-label={t("The Process")}>
            {phases.map((step, i) => (
              <button
                type="button"
                key={step.title}
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                aria-pressed={i === current}
                aria-controls="phase-view"
                aria-label={t(step.title)}
                onKeyDown={(e) => {
                  const key = e.key;
                  const target =
                    key === "Home"
                      ? 0
                      : key === "End"
                        ? 5
                        : key === "ArrowLeft" || key === "ArrowUp"
                          ? (i + 5) % 6
                          : key === "ArrowRight" || key === "ArrowDown"
                            ? (i + 1) % 6
                            : null;
                  if (target !== null) {
                    e.preventDefault();
                    buttons.current[target]?.focus();
                  }
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") go(i);
                }}
                onFocus={() => go(i)}
                onClick={() => go(i)}
              >
                <span>0{i + 1}</span>
                <strong>{t(step.title)}</strong>
                <ArrowRight aria-hidden="true" size={20} />
              </button>
            ))}
          </div>
          <figure
            id="phase-view"
            className="build-stage"
            onTouchStart={(e) => {
              const pt = e.touches[0];
              start.current = e.touches.length === 1 ? { x: pt.clientX, y: pt.clientY } : null;
            }}
            onTouchEnd={(e) => {
              const pt = e.changedTouches[0];
              if (!start.current) return;
              const x = pt.clientX - start.current.x,
                y = pt.clientY - start.current.y;
              start.current = null;
              if (Math.abs(x) > 42 && Math.abs(x) > Math.abs(y) * 1.5)
                go(current + (x < 0 ? 1 : -1));
            }}
            onTouchCancel={() => {
              start.current = null;
            }}
          >
            <div className="build-photo">
              {phases.map((step, i) => (
                <img
                  key={step.url}
                  loading="lazy"
                  src={step.url}
                  alt={current === i ? t(step.caption) : ""}
                  className={
                    current === i ? "build-shutters" : last === i ? "build-back" : "build-hidden"
                  }
                />
              ))}
              <div className="build-tag">
                {t(phase.project)} · {t(phase.kind)}
              </div>
            </div>
            <figcaption aria-live="polite" aria-atomic="true">
              <div className="build-line">
                <span style={{ transform: "scaleX(" + (current + 1) / 6 + ")" }} />
              </div>
              <div className="build-text" key={phase.title}>
                <span>0{current + 1} / 06</span>
                <div>
                  <h3>{t(phase.title)}</h3>
                  <p>{t(phase.desc)}</p>
                </div>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- Current Projects — teaser linking to /projects ---------- */

function CurrentProjectsTeaser() {
  const { t, locale } = useLanguage();
  return (
    <section id="current-projects" className="scroll-mt-24 bg-background py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow text-clay">{t("Current Projects")}</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              {t("Work across")} <em>{t("the coast.")}</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link
              to="/{-$lang}/projects"
              params={{ lang: locale }}
              className="inline-flex min-h-10 items-center gap-1 border-b border-ink/35 hover:border-clay"
            >
              {t("All current projects")} <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <a
              href="#projects"
              className="inline-flex min-h-10 items-center gap-1 border-b border-ink/35 hover:border-clay"
            >
              {t("Photo gallery")} <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="#ronda"
              className="inline-flex min-h-10 items-center gap-1 border-b border-ink/35 hover:border-clay"
            >
              {t("Ronda preview")} <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
        <CurrentProjectsCarousel />
      </div>
    </section>
  );
}

/* ---------- Projects — filterable masonry + lightbox ---------- */

function Projects() {
  const { t } = useLanguage();
  return (
    <section id="projects" className="scroll-mt-24 border-y border-border bg-sand py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="eyebrow">{t("Selected work")}</p>
        <h2 className="mt-4 font-serif text-5xl md:text-6xl">{t("Details of our work")}</h2>
        <FeaturedGallery />
      </div>
    </section>
  );
}

function BeforeAfter() {
  const { t } = useLanguage();
  const [pos, setPos] = useState(50);

  return (
    <section id="before-after" className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <div>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            {t("Before and")} <em>{t("after.")}</em>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            {t("Drag the slider or use the arrow keys to compare the two views.")}
          </p>
        </div>
        <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-muted focus-within:ring-2 focus-within:ring-clay">
          <img
            src={beforeReno.url}
            alt={t("Before renovation")}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
            loading="lazy"
            decoding="async"
          />
          <img
            src={v50.url}
            alt={t("After renovation")}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
            loading="lazy"
            decoding="async"
            style={{ clipPath: "inset(0 0 0 " + pos + "%)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-px bg-ivory"
            style={{ left: pos + "%" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-clay text-teal-deep shadow-lg"
            style={{ left: pos + "%" }}
          >
            <ChevronLeft className="size-4" />
            <ChevronRight className="-ml-1 size-4" />
          </div>
          <span className="absolute left-3 top-3 bg-teal-deep px-2 py-1 text-xs text-ivory">
            {t("Before")}
          </span>
          <span className="absolute right-3 top-3 bg-clay px-2 py-1 text-xs text-teal-deep">
            {t("After")}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            aria-label={t("Compare before and after")}
            onChange={(event) => setPos(Number(event.currentTarget.value))}
            className="absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

const testimonials = [
  {
    q: "Impressive construction work. The finishes and attention to detail exceeded our expectations. Highly recommended for anyone building on the coast.",
    who: "Laura Martínez",
    role: "Homeowner · Marbella",
  },
  {
    q: "Great communication throughout, honest budgeting, and unbeatable final results. The project ran on the timeline we agreed at the start.",
    who: "Javier Rodríguez",
    role: "Property investor · Estepona",
  },
  {
    q: "They coordinated everything — architects, permits, trades. As an overseas owner, that single point of contact made the difference.",
    who: "Michael Weber",
    role: "Overseas client · Mijas",
  },
];

function Testimonials() {
  const { t } = useLanguage();
  const [i, setI] = useState(0);
  const review = testimonials[i];
  return (
    <section id="voices" className="scroll-mt-24 bg-teal-deep py-14 text-ivory md:py-20">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <h2 className="font-serif text-3xl text-ivory md:text-4xl">{t("Client feedback")}</h2>
        <blockquote className="mt-6" aria-live="polite">
          <p className="font-serif text-xl leading-relaxed text-ivory md:text-2xl">
            “{t(review.q)}”
          </p>
          <footer className="mt-5 text-sm text-clay-soft">
            {review.who} <span className="text-ivory/75">· {t(review.role)}</span>
          </footer>
        </blockquote>
        <div className="mt-5 flex justify-center gap-1">
          {testimonials.map((item, index) => (
            <button
              type="button"
              key={item.who}
              aria-label={t("Client feedback") + " · " + item.who}
              aria-pressed={i === index}
              className="grid size-10 place-items-center text-ivory/50 hover:text-clay-soft aria-pressed:text-clay-soft"
              onClick={() => setI(index)}
            >
              <span aria-hidden className="h-px w-5 bg-current" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

const faqs = [
  {
    q: "Where does RK Topcraft operate on the Costa del Sol?",
    a: "Across the whole Costa del Sol, with concentration in Sotogrande, Marbella, Estepona, Mijas and Benalmádena. We adapt to the conditions of each plot and municipality.",
  },
  {
    q: "What types of homes do you build?",
    a: "Bespoke single-family villas and residential reforms, always from a properly defined technical project — including complex works, structural interventions and full finishing packages.",
  },
  {
    q: "Do you handle licences and permits?",
    a: "Yes. We coordinate the preparation of documentation and the administrative follow-up needed to obtain licences, working with the responsible technicians.",
  },
  {
    q: "Do you work with overseas clients remotely?",
    a: "Regularly. We provide English, Spanish and German communication, weekly written progress reports and video walkthroughs so you can follow the build from abroad.",
  },
  {
    q: "How long does a villa build typically take?",
    a: "From licence in hand to keys, most bespoke villas run 14–20 months depending on scale and finishing level. Reforms range from a few weeks to several months.",
  },
  {
    q: "Do I need to already own a plot?",
    a: "No. We can help you search, evaluate and assess the viability of a plot on the Costa del Sol before the construction project begins.",
  },
];

function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t border-border bg-ivory py-14 md:py-20 scroll-mt-24">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="max-w-3xl reveal">
          <p className="eyebrow">{t("Frequently Asked")}</p>
          <h2 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">
            {t("Building on the coast —")} <em>{t("answered.")}</em>
          </h2>
        </div>

        <ul className="mt-14 divide-y divide-border border-y border-border reveal">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-8 py-6 text-left transition hover:text-clay"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl leading-snug text-ink md:text-2xl">
                    {t(f.q)}
                  </span>
                  <span className="mt-1 flex-none text-clay">
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
                      {t(f.a)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Contact CTA (with form) ---------- */

function ContactCTA() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "Villa Construction",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("saving");
    setErrorMsg(null);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.from("leads").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        project_type: form.type,
        message: form.message.trim() || null,
      });
      if (error) throw error;
      setStatus("sent");
    } catch (err) {
      console.error("Lead submission failed", err);
      setErrorMsg("Something went wrong. Please try WhatsApp or email us directly.");
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-teal grain text-ivory scroll-mt-24"
    >
      <div className="relative mx-auto grid max-w-7xl gap-9 px-6 py-14 md:gap-12 md:grid-cols-[1.1fr_1fr] md:px-10 md:py-20">
        <div className="reveal">
          <p className="eyebrow text-clay-soft">{t("Start a project")}</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight md:text-5xl text-ivory">
            {t("Let’s discuss")} <em className="text-clay-soft">{t("your project.")}</em>
          </h2>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-ivory/80">
            {t("Request a free site visit or tell us what you’re planning.")}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsappLink(t("Hello RK Topcraft, I’d like to discuss a project."))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-clay px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep hover:bg-clay-soft transition"
            >
              <MessageCircle className="h-4 w-4" /> {t("Chat on WhatsApp")}
            </a>
            <a
              href={PHONE_LINK}
              className="inline-flex items-center gap-3 border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[0.24em] text-ivory hover:bg-ivory hover:text-teal transition"
            >
              <Phone className="h-4 w-4" /> {t("Call")} {PHONE}
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm max-w-md">
            <ContactRow icon={Mail} label={t("Email")} value={CONTACT_EMAIL} />
            <ContactRow
              icon={MapPin}
              label={t("Coverage")}
              value="Sotogrande · Marbella · Estepona · Mijas · Benalmádena"
            />
            <ContactRow
              icon={Languages}
              label={t("Languages")}
              value={t("English · Spanish · German · Russian")}
            />
            <ContactRow icon={ShieldCheck} label={t("Licence")} value="B75276881" />
          </dl>
        </div>

        <form onSubmit={submit} className="relative bg-ivory text-ink p-8 md:p-10 reveal">
          <h3 className="font-serif text-2xl">{t("Tell us about your project")}</h3>

          <div className="mt-8 space-y-5">
            <Field
              id="enquiry-name"
              label={t("Name")}
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
              required
            />
            <Field
              id="enquiry-email"
              label={t("Email")}
              type="email"
              value={form.email}
              onChange={(v) => setForm((f) => ({ ...f, email: v }))}
              required
            />
            <div>
              <label htmlFor="enquiry-project-type" className="text-sm font-medium text-ink">
                {t("Project type")}
              </label>
              <select
                id="enquiry-project-type"
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                className="mt-2 w-full border border-border bg-ivory px-3 py-3 text-sm focus:border-clay focus:outline-none"
              >
                <option value="Villa Construction">{t("Villa Construction")}</option>
                <option value="Renovation">{t("Renovation")}</option>
                <option value="Pool & Outdoor">{t("Pool & Outdoor")}</option>
                <option value="Project Management">{t("Project Management")}</option>
                <option value="Plot search & feasibility">{t("Plot search & feasibility")}</option>
              </select>
            </div>
            <div>
              <label htmlFor="enquiry-message" className="text-sm font-medium text-ink">
                {t("Message")}
              </label>
              <textarea
                id="enquiry-message"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                rows={4}
                className="mt-2 w-full border border-border bg-ivory px-3 py-3 text-sm focus:border-clay focus:outline-none resize-none"
                placeholder={t("Location, timeline, plot info…")}
              />
            </div>
            <button
              type="submit"
              disabled={status === "saving"}
              className="w-full inline-flex items-center justify-center gap-2 bg-clay px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep hover:bg-clay-soft transition disabled:opacity-60"
            >
              {t(
                status === "saving"
                  ? "Sending…"
                  : status === "sent"
                    ? "Sent — thanks!"
                    : "Send enquiry",
              )}{" "}
              <ArrowUpRight className="h-4 w-4" />
            </button>
            {errorMsg && (
              <p role="alert" className="text-sm text-destructive">
                {t(errorMsg)}
              </p>
            )}
            {status === "sent" && (
              <p role="status" className="text-sm text-ink">
                {t("Thanks. Your enquiry was sent.")}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  required,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-clay">*</span>}
      </label>
      <input
        id={id}
        autoComplete={type === "email" ? "email" : "name"}
        type={type}
        value={value}
        required={required}
        maxLength={200}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border border-border bg-ivory px-3 py-3 text-sm focus:border-clay focus:outline-none"
      />
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <Icon className="mt-1 h-4 w-4 flex-none text-clay-soft" strokeWidth={1.5} />
      <div>
        <dt className="text-[0.62rem] uppercase tracking-[0.24em] text-ivory/60">{label}</dt>
        <dd className="mt-1 text-ivory text-sm">{value}</dd>
      </div>
    </div>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-teal-deep text-ivory">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-3xl">RK Topcraft</span>
            <span className="text-[0.6rem] tracking-[0.36em] uppercase mt-1 opacity-70">
              {t("Construction · Costa del Sol")}
            </span>
          </div>
          <p className="mt-6 text-sm text-ivory/70 max-w-md leading-relaxed">
            {t("Villa construction and renovations on the Costa del Sol.")}
          </p>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-clay-soft">{t("Areas")}</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>Sotogrande</li>
            <li>Marbella</li>
            <li>Estepona</li>
            <li>Mijas</li>
            <li>Benalmádena</li>
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-clay-soft">
            {t("Contact")}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>
              <a href={PHONE_LINK} className="hover:text-clay-soft transition">
                {PHONE}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(t("Hello RK Topcraft, I’d like to discuss a project."))}
                target="_blank"
                rel="noreferrer"
                className="hover:text-clay-soft transition"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={"mailto:" + CONTACT_EMAIL} className="hover:text-clay-soft transition">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 md:flex-row md:items-center md:justify-between md:px-10 text-[0.68rem] uppercase tracking-[0.22em] text-ivory/50">
          <span>
            © {new Date().getFullYear()} RK Topcraft Construction · {t("Licence")} B75276881
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Floating WhatsApp ---------- */

function FloatingWhatsApp() {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href={whatsappLink(t("Hello RK Topcraft, I’d like to discuss a project."))}
      target="_blank"
      rel="noreferrer"
      aria-label={t("Chat on WhatsApp")}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-4 right-4 z-40 h-11 w-11 sm:bottom-6 sm:right-6 sm:h-12 sm:w-12 rounded-full bg-clay text-teal-deep flex items-center justify-center shadow-lg transition-all duration-300 hover:bg-clay-soft ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

/* ---------- Ronda — mysterious upcoming project teaser ---------- */

function RondaTeaser() {
  const { t } = useLanguage();
  const [reveal, setReveal] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const backRef = useRef<HTMLDivElement | null>(null);
  const frontRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [swap, setSwap] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setReveal(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    // Skip parallax for reduced-motion or coarse (touch) pointers.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    if (rafRef.current != null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const dx = (x - 50).toFixed(2);
      const dy = (y - 50).toFixed(2);
      if (spotRef.current) {
        spotRef.current.style.setProperty("--mx", `${x}%`);
        spotRef.current.style.setProperty("--my", `${y}%`);
      }
      if (backRef.current) {
        backRef.current.style.transform = `translate(calc(-4% + ${(-Number(dx) * 0.05).toFixed(2)}%), calc(6% + ${(-Number(dy) * 0.05).toFixed(2)}%)) rotate(-3deg)`;
      }
      if (frontRef.current) {
        frontRef.current.style.transform = `translate(calc(4% + ${(Number(dx) * 0.06).toFixed(2)}%), calc(-4% + ${(Number(dy) * 0.06).toFixed(2)}%)) rotate(2.5deg)`;
      }
    });
  };

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  // Front/back pair — click cycles them while the layered design stays identical
  const back = swap ? ronda1 : ronda2;
  const front = swap ? ronda2 : ronda1;
  const backLabel = swap ? "Study II · Terrace" : "Study I · Facade";
  const frontLabel = swap ? "Study I · Facade" : "Study II · Terrace";

  return (
    <section
      id="ronda"
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden bg-teal-deep grain text-ivory scroll-mt-24"
    >
      {/* Painterly backdrop — the two concept paintings, blurred, tinted */}
      <div className="absolute inset-0">
        <img
          src={ronda1.url}
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[2000ms] ${reveal ? "opacity-40 scale-105" : "opacity-0 scale-110"}`}
          style={{ filter: "blur(28px) saturate(0.9)" }}
        />
        <img
          src={ronda2.url}
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover mix-blend-overlay transition-all duration-[2500ms] delay-200 ${reveal ? "opacity-55 scale-105" : "opacity-0 scale-110"}`}
          style={{ filter: "blur(40px) saturate(1.2)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-deep/85 via-teal-deep/70 to-teal-deep/95" />
        {/* Cursor-follow spotlight */}
        <div
          ref={spotRef}
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(197,160,89,0.18), transparent 60%)",
            opacity: reveal ? 1 : 0,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
        <div className="grid gap-14 md:grid-cols-[1fr_1.1fr] md:gap-20 items-center">
          {/* LEFT — copy */}
          <div>
            <div
              className={`flex items-center gap-3 transition-all duration-1000 ${reveal ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
            >
              <span className="h-px w-10 bg-clay" />
              <span className="text-[0.65rem] uppercase tracking-[0.4em] text-clay-soft">
                {t("Classified · In Concept")}
              </span>
            </div>

            <h2
              className={`mt-8 font-serif text-[clamp(2.2rem,5.4vw,6rem)] leading-[1.02] text-ivory transition-all duration-1000 delay-100 ${reveal ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {t("Something")}
              <br />
              <em className="text-clay-soft">{t("unseen,")}</em>
              <br />
              {t("near")}{" "}
              <span className="relative inline-block">
                {t("Ronda.")}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-clay transition-all duration-[1400ms] delay-700 ${reveal ? "w-full" : "w-0"}`}
                />
              </span>
            </h2>

            <p
              className={`mt-10 max-w-lg text-base leading-relaxed text-ivory/80 md:text-lg transition-all duration-1000 delay-300 ${reveal ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              {t(
                "A private residence hidden above the gorge. Bougainvillea against dusk stone, water that catches the last of the sierra light, glass that dissolves into cliff.",
              )}
            </p>
            <p
              className={`mt-6 max-w-lg text-base leading-relaxed text-ivory/70 transition-all duration-1000 delay-500 ${reveal ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              {t("Something the Costa del Sol has")}{" "}
              <em className="text-clay-soft not-italic font-medium">{t("not yet seen.")}</em>{" "}
              {t("Renderings are held in-studio; these paintings are the only glimpse released.")}
            </p>

            <dl
              className={`mt-12 grid grid-cols-3 gap-6 border-t border-ivory/15 pt-8 max-w-md transition-all duration-1000 delay-700 ${reveal ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <RondaMeta k={t("Location")} v="Serranía de Ronda" />
              <RondaMeta k={t("Phase")} v={t("Concept")} />
              <RondaMeta k={t("Reveal")} v="2027" />
            </dl>

            <div
              className={`mt-12 transition-all duration-1000 delay-[900ms] ${reveal ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <a
                href={whatsappLink(
                  t("Hello RK Topcraft, please add me to the private Ronda preview list."),
                )}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 border border-clay-soft/60 px-5 py-4 text-xs uppercase tracking-[0.16em] text-clay-soft hover:bg-clay hover:border-clay hover:text-ivory transition"
              >
                {t("Request private preview")}
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* RIGHT — layered painting stack (click to reveal the other study) */}
          <button
            type="button"
            onClick={() => setSwap((s) => !s)}
            aria-label={t("Reveal the other concept study")}
            className="group relative aspect-[4/5] w-full cursor-pointer text-left"
          >
            {/* Back card */}
            <div
              ref={backRef}
              className={`absolute inset-0 will-change-transform transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${reveal ? "opacity-100 translate-y-0 rotate-[-2deg]" : "opacity-0 translate-y-10 rotate-[-6deg]"}`}
              style={reveal ? { transform: "translate(-4%, 6%) rotate(-3deg)" } : undefined}
            >
              <div className="relative h-full w-full shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
                <img
                  key={`back-${swap}`}
                  src={back.url}
                  alt={t("Ronda concept painting")}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="h-full w-full object-cover animate-in fade-in duration-700"
                />
                <div className="absolute inset-0 ring-1 ring-ivory/20" />
                <span className="absolute bottom-3 left-3 bg-teal-deep/70 backdrop-blur px-2 py-1 text-[0.55rem] uppercase tracking-[0.3em] text-ivory/80">
                  {t(backLabel)}
                </span>
              </div>
            </div>
            {/* Front card */}
            <div
              ref={frontRef}
              className={`absolute inset-0 will-change-transform transition-all duration-[900ms] delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${reveal ? "opacity-100 translate-y-0 rotate-[2deg]" : "opacity-0 translate-y-10 rotate-[6deg]"}`}
              style={reveal ? { transform: "translate(4%, -4%) rotate(2.5deg)" } : undefined}
            >
              <div className="relative h-full w-full shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-[1.015]">
                <img
                  key={`front-${swap}`}
                  src={front.url}
                  alt={t("Ronda concept painting")}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="h-full w-full object-cover animate-in fade-in duration-700"
                />
                <div className="absolute inset-0 ring-1 ring-ivory/20" />
                <span className="absolute bottom-3 left-3 bg-clay/85 px-2 py-1 text-[0.55rem] uppercase tracking-[0.3em] text-ivory">
                  {t(frontLabel)}
                </span>
              </div>
            </div>

            {/* Tap hint */}
            <span
              className={`pointer-events-none absolute bottom-2 right-2 z-10 border border-ivory/25 bg-teal-deep/60 backdrop-blur px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.3em] text-ivory/80 transition-opacity duration-700 delay-[1200ms] ${reveal ? "opacity-100" : "opacity-0"} group-hover:bg-clay group-hover:text-ivory group-hover:border-clay`}
            >
              {t("Tap to reveal")}
            </span>

            {/* Wax seal */}
            <div
              className={`absolute -top-4 -right-4 h-20 w-20 rounded-full border border-clay-soft/50 flex items-center justify-center rotate-[8deg] backdrop-blur-sm bg-teal-deep/40 transition-all duration-1000 delay-[1100ms] ${reveal ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
            >
              <div className="text-center leading-tight">
                <div className="font-serif italic text-clay-soft text-lg">RK</div>
                <div className="text-[0.5rem] tracking-[0.28em] text-ivory/70 uppercase">
                  {t("Private")}
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* bottom hairline marquee */}
      <div className="relative border-t border-ivory/10 py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="mx-6 inline-flex items-center gap-6 text-[0.6rem] uppercase tracking-[0.4em] text-ivory/40"
            >
              {t("Ronda 2027 · By invitation")}
              <span className="h-1 w-1 rounded-full bg-clay/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function RondaMeta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[0.58rem] uppercase tracking-[0.28em] text-ivory/50">{k}</dt>
      <dd className="mt-2 font-serif text-lg text-ivory">{v}</dd>
    </div>
  );
}
