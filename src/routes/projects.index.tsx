import { LanguageMenu } from "@/components/Language";
import { useLanguage } from "@/lib/language";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { CurrentProjectsCarousel } from "@/components/CurrentProjectsCarousel";
import { PROJECTS } from "@/data/current-projects";
import { CurrentProjectCard } from "@/components/CurrentProjectCard";
import headerBg from "@/assets/projects/la-roca/view-villa-day.jpg.asset.json";

import { whatsappLink } from "@/lib/site-contact";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Current Projects — RK Topcraft, Costa del Sol" },
      {
        name: "description",
        content:
          "Explore RK Topcraft villa construction, site progress and renovation projects along the Costa del Sol.",
      },
      { property: "og:title", content: "Current Projects — RK Topcraft" },
      {
        property: "og:description",
        content:
          "A look at villa construction, foundations and renovation across the Costa del Sol.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CurrentProjectsPage,
});

function CurrentProjectsPage() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background text-ink">
      <PageHeader />
      <main>
        <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-20">
          <CurrentProjectsCarousel />
          <h2 className="mt-14 font-serif text-3xl text-ink">{t("Project index")}</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <CurrentProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <ClosingCTA />
      </main>
    </div>
  );
}

function PageHeader() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-teal-deep text-ivory">
      <img
        src={headerBg.url}
        alt={t("La Roca de San Diego — villa exterior by day")}
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-teal-deep/70 via-teal-deep/60 to-teal-deep/90" />
      <div className="absolute inset-0 opacity-[0.10] bg-[radial-gradient(circle_at_20%_20%,#C5A059_0,transparent_50%),radial-gradient(circle_at_80%_80%,#C5A059_0,transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-14 md:px-10 md:pt-28 md:pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.28em] text-ivory/80 hover:text-clay-soft transition"
        >
          ← RK Topcraft
        </Link>
        <div className="absolute right-6 top-8 bg-ivory px-2">
          <LanguageMenu />
        </div>
        <p className="eyebrow mt-10 text-clay-soft">Costa del Sol</p>
        <h1 className="mt-6 font-serif text-6xl leading-[1.02] md:text-8xl max-w-4xl drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)]">
          {t("Current")} <em className="text-clay-soft">{t("Projects")}</em>
        </h1>
        <p className="mt-8 max-w-2xl font-sans text-base leading-relaxed text-ivory/90 md:text-lg">
          {t("Villa construction, work on site and apartment renovation by RK Topcraft.")}
        </p>
      </div>
    </section>
  );
}

function ClosingCTA() {
  const { t } = useLanguage();
  return (
    <section className="border-t border-border/70 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20 text-center">
        <p className="eyebrow text-clay">{t("Get in touch")}</p>
        <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink">
          {t("Interested in one of our")} <em>{t("projects")}</em>?
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-sans text-base text-ink/70">
          {t("Ask about the work shown here or get in touch about your own project.")}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappLink(t("Hello RK Topcraft, I’d like to discuss a project."))}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 bg-clay px-7 py-4 text-xs font-medium uppercase tracking-[0.24em] text-ivory hover:bg-clay-soft transition"
          >
            <MessageCircle className="h-4 w-4" />
            {t("WhatsApp us")}
          </a>
          <Link
            to="/"
            hash="contact"
            className="group inline-flex items-center gap-3 border border-ink/30 px-7 py-4 text-xs font-medium uppercase tracking-[0.24em] text-ink hover:bg-ink hover:text-ivory transition"
          >
            {t("Contact form")}
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
