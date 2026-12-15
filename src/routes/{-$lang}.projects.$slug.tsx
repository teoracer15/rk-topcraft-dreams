import { localizedPath } from "@/lib/locales";
import { pageHead, requireLanguage, missingPage } from "@/lib/seo";
import { LanguageMenu } from "@/components/Language";
import { useLanguage } from "@/lib/language";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ProjectViewer } from "@/components/FeaturedGallery";
import {
  FEATURED_PROJECTS,
  photoHeadings,
  type FeaturedPhoto,
  type FeaturedProject,
} from "@/data/featured-gallery";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  ChevronLeft,
  Download,
  Expand,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/current-projects";
import { StatusBadge } from "@/components/CurrentProjectCard";

import { PhotoDate, ProjectFeatures } from "@/components/ProjectFeatures";
import { whatsappLink, isForSale } from "@/lib/site-contact";

export const Route = createFileRoute("/{-$lang}/projects/$slug")({
  loader: ({ params }) => {
    requireLanguage({ params });
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) =>
    loaderData ? pageHead(params.lang, loaderData.project) : missingPage(),
  component: ProjectDetail,
  notFoundComponent: ProjectNotFound,
});

function ProjectNotFound() {
  const { t, locale } = useLanguage();
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 text-center">
      <div>
        <p className="eyebrow text-clay">{t("Not found")}</p>
        <h1 className="mt-4 font-serif text-5xl text-ink">{t("Project not found")}</h1>
        <Link
          to="/{-$lang}/projects"
          params={{ lang: locale }}
          className="mt-8 inline-flex items-center gap-2 border border-ink px-6 py-3 text-xs uppercase tracking-[0.24em] text-ink hover:bg-ink hover:text-ivory transition"
        >
          {t("Back to Current Projects")}
        </Link>
      </div>
    </div>
  );
}

function ProjectDetail() {
  const { t, lang, locale } = useLanguage();
  const { project } = Route.useLoaderData();
  const forSale = isForSale(project.slug);
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const enquiry = t(
    forSale
      ? "Hello RK Topcraft, I’d like to arrange a viewing of {project}."
      : "Hello RK Topcraft, I’d like to discuss a custom project similar to {project}.",
  ).replace("{project}", t(project.name));
  const enquiryUrl = whatsappLink(
    enquiry + " " + origin + localizedPath(lang, "/projects/" + project.slug),
  );
  const collection = FEATURED_PROJECTS.find(({ slug }) => slug === project.slug);
  const lead = collection?.photos[0];
  const hero = collection?.photos.find((item) => item.id === project.coverPhotoId) ?? lead;
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);

  function openPhoto(photo: FeaturedPhoto, button: HTMLButtonElement) {
    if (!collection) return;
    opener.current = button;
    setIndex(collection.photos.indexOf(photo));
  }

  const facts = Object.entries({
    Location: project.facts.location,
    "Plot size": project.facts.plotSize,
    "Build size": project.facts.buildSize,
    Bedrooms: project.facts.bedrooms,
    Bathrooms: project.facts.bathrooms,
    Status: project.facts.status,
  }).filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <div className="min-h-screen bg-background text-ink">
      <a
        href="#project-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-5 focus:py-3 focus:text-ivory"
      >
        {t("Skip to project")}
      </a>
      <header className="border-b border-border/70 bg-ivory/85 backdrop-blur-md sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 md:px-10">
          <Link
            to="/{-$lang}/projects"
            params={{ lang: locale }}
            className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.12em] text-ink/70 hover:text-clay transition"
          >
            <ChevronLeft className="h-4 w-4" /> {t("All current projects")}
          </Link>
          <div className="flex shrink-0 items-center gap-3">
            <LanguageMenu />
            <Link to="/{-$lang}" params={{ lang: locale }} className="font-serif text-lg text-ink">
              RK Topcraft
            </Link>
          </div>
        </div>
      </header>

      <main
        id="project-content"
        aria-labelledby="project-title"
        tabIndex={-1}
        className="scroll-mt-20"
      >
        {hero && (
          <div className="mx-auto max-w-7xl md:px-10 md:pt-6">
            <button
              type="button"
              aria-label={t(hero.kind) + " · " + t(hero.caption)}
              onClick={(event) => openPhoto(hero, event.currentTarget)}
              className="group relative block rk-project-opening aspect-[3/2] w-full cursor-zoom-in overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-clay sm:aspect-video lg:aspect-[2/1]"
            >
              <img
                style={{ viewTransitionName: "project-" + project.slug }}
                src={hero.large}
                srcSet={
                  hero.small && hero.width && hero.height
                    ? hero.small +
                      " " +
                      Math.round((800 * hero.width) / Math.max(hero.width, hero.height)) +
                      "w, " +
                      hero.large +
                      " " +
                      hero.width +
                      "w"
                    : undefined
                }
                sizes="(min-width: 1280px) 1200px, (min-width: 768px) calc(100vw - 80px), 100vw"
                width={hero.width}
                height={hero.height}
                alt={t(hero.caption)}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_30%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 right-4 grid size-10 place-items-center bg-ink/70 text-ivory group-hover:bg-ink">
                <Expand aria-hidden="true" className="size-4" />
              </span>
            </button>
          </div>
        )}

        <section
          className={`mx-auto max-w-7xl px-6 pb-10 md:px-10 ${hero ? "pt-6 md:pt-7" : "pt-16 md:pt-24"}`}
        >
          <div className="flex flex-wrap items-center gap-4">
            {project.status && <StatusBadge status={project.status} />}
            <span className="text-sm">{t(forSale ? "For sale" : "Private commission")}</span>
          </div>
          <h1
            id="project-title"
            className="font-serif text-5xl md:text-6xl leading-[1.06] text-ink max-w-4xl [&:not(:first-child)]:mt-3"
          >
            {t(project.name)}
          </h1>
          {forSale && (
            <div className="rk-sale-actions mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-border py-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/85">
                {project.facts.bedrooms && (
                  <span className="inline-flex items-center gap-2">
                    <BedDouble aria-hidden className="size-5" />
                    {t(project.facts.bedrooms.split(" ")[0] + " bedrooms")}
                  </span>
                )}
                {project.facts.bathrooms && (
                  <span className="inline-flex items-center gap-2">
                    <Bath aria-hidden className="size-5" />
                    {t(project.facts.bathrooms.split(" ")[0] + " bathrooms")}
                  </span>
                )}
                {project.facts.buildSize && (
                  <span>{t(project.facts.buildSize).split(" · ")[0]}</span>
                )}
              </div>
              <div className="grid w-full gap-3 sm:flex sm:w-auto sm:flex-wrap">
                <a
                  href={enquiryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-clay px-3 py-3 text-center text-xs font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-clay-soft sm:px-5 sm:tracking-[0.1em]"
                >
                  {t("Arrange a viewing")} <ArrowUpRight aria-hidden className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-3 border border-ink/60 px-5 py-3 text-sm transition-colors hover:bg-ink hover:text-ivory"
                  download
                  href={`/projects/${project.slug}-${lang}.pdf`}
                >
                  {t("Download brochure")} · PDF <Download aria-hidden className="size-4" />
                </a>
              </div>
            </div>
          )}
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink/80">
            {t(project.summary)}
          </p>
          {project.location && (
            <p className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {t(project.location)}
            </p>
          )}
          <p className="mt-4 text-xs uppercase tracking-[0.24em] text-clay">{t(project.type)}</p>
        </section>

        {/* Body */}
        <section className="mx-auto max-w-7xl px-6 pb-12 pt-4 md:px-10 md:pb-16">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="font-serif text-3xl text-ink">{t("Project scope")}</h2>
              <div className="mt-6 space-y-6 font-sans text-base leading-relaxed text-ink/85">
                <p>{t(project.description)}</p>
                {project.longDescription && <p>{t(project.longDescription)}</p>}
              </div>
            </div>

            {facts.length > 0 && (
              <aside className="md:col-span-5">
                <div className="bg-card border border-border/70 p-8">
                  <p className="eyebrow text-clay">{t("Key facts")}</p>
                  <dl className="mt-6 divide-y divide-border/70">
                    {facts.map(([label, value]) => (
                      <Fact key={label} k={label} v={value} />
                    ))}
                  </dl>
                </div>
              </aside>
            )}
          </div>
        </section>

        {collection && (
          <ProjectFeatures key={project.slug} collection={collection} onOpen={openPhoto} />
        )}
        {collection && (
          <section
            className={
              collection.photos.length > 1 ? "mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-24" : ""
            }
          >
            {collection.photos.length > 1 && (
              <>
                <h2 className="mb-8 border-t border-border pt-10 font-serif text-4xl">
                  {t("Project gallery")}
                </h2>
                <CaseStudyPhotos collection={collection} hero={hero} onOpen={openPhoto} />
              </>
            )}
            <ProjectViewer
              project={index === null ? undefined : collection}
              index={index ?? 0}
              onIndex={setIndex}
              onClose={() => setIndex(null)}
              onRestoreFocus={() => opener.current?.focus({ preventScroll: true })}
            />
          </section>
        )}

        {/* CTA */}
        <section className="border-t border-border/70 bg-teal-deep text-ivory">
          <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20 text-center">
            <p className="eyebrow text-clay-soft">{t("Enquire")}</p>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl">
              {t(forSale ? "Interested in this property?" : "Want to discuss a similar project?")}
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-sans text-base text-ivory/80">
              {t(
                forSale
                  ? "Arrange a private viewing or request full specifications, plans and availability."
                  : "Tell us what you are planning and where you are in the process.",
              )}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 bg-clay px-7 py-4 text-xs font-medium uppercase tracking-[0.24em] text-ivory hover:bg-clay-soft transition"
              >
                <MessageCircle className="h-4 w-4" />
                {t(forSale ? "Arrange a viewing" : "Discuss a similar project")} · WhatsApp
              </a>
              <Link
                to="/{-$lang}"
                params={{ lang: locale }}
                hash="contact"
                className="group inline-flex items-center gap-3 border border-ivory/40 px-7 py-4 text-xs font-medium uppercase tracking-[0.24em] text-ivory hover:bg-clay hover:border-clay transition"
              >
                {t("Contact form")}
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Other projects */}
        {PROJECTS.length > 1 && (
          <nav className="mx-auto max-w-7xl px-6 py-24 md:px-10" aria-labelledby="related-projects">
            <h2 id="related-projects" className="eyebrow text-clay">
              {t("More current projects")}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROJECTS.filter((p) => p.slug !== project.slug).map((p) => (
                <Link
                  key={p.slug}
                  to="/{-$lang}/projects/$slug"
                  params={{ lang: locale, slug: p.slug }}
                  className="border border-border/70 p-6 hover:border-clay transition"
                >
                  <p className="text-[0.6rem] uppercase tracking-[0.28em] text-ink/60">
                    {t(p.location ?? p.type)}
                  </p>
                  <p className="mt-3 font-serif text-2xl text-ink">{t(p.name)}</p>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </main>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  const { t } = useLanguage();
  return (
    <div className="flex items-baseline justify-between py-4 gap-6">
      <dt className="text-[0.6rem] uppercase tracking-[0.28em] text-ink/55">{t(k)}</dt>
      <dd className="font-serif text-lg text-ink text-right">{t(v)}</dd>
    </div>
  );
}

function CaseStudyPhotos({
  collection,
  hero,
  onOpen,
}: {
  collection: FeaturedProject;
  hero?: FeaturedPhoto;
  onOpen: (photo: FeaturedPhoto, button: HTMLButtonElement) => void;
}) {
  const { t } = useLanguage();
  const groups = Object.entries(photoHeadings).flatMap(([kind, heading], groupIndex) => {
    const photos = collection.photos.filter((photo) => photo !== hero && photo.kind === kind);

    return photos.length
      ? [
          {
            id: "project-photo-group-" + groupIndex,
            kind,
            heading: kind === "Construction progress" ? "Progress journal" : heading,
            photos,
          },
        ]
      : [];
  });

  function photoGrid(photos: FeaturedProject["photos"]) {
    return (
      <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.id}>
            <button
              type="button"
              className="group h-full w-full border border-border bg-ivory text-left focus-visible:outline-2 focus-visible:outline-clay"
              aria-label={t("Photo") + " · " + t(photo.caption)}
              onClick={(event) => onOpen(photo, event.currentTarget)}
            >
              <img
                src={photo.small ?? photo.large}
                alt={t(photo.caption)}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full bg-muted object-cover"
              />
              <span className="block p-3 text-xs leading-snug text-ink group-hover:text-teal sm:text-sm">
                {t(photo.caption)}
                <PhotoDate photo={photo} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="space-y-10">
      {groups.length > 1 && (
        <nav aria-label={t("Photo categories")} className="flex flex-wrap gap-2">
          {groups.map(({ id, heading }) => (
            <a
              key={id}
              href={"#" + id}
              className="inline-flex min-h-10 items-center border border-border px-3 text-sm text-ink hover:border-clay"
            >
              {t(heading)}
            </a>
          ))}
        </nav>
      )}
      {groups.map(({ id, kind, heading, photos }) => {
        const featured = kind === "Architectural render" ? photos.slice(0, 6) : photos;
        const remaining = photos.slice(featured.length);
        return (
          <section key={kind} id={id} aria-label={t(heading)} className="scroll-mt-24">
            <h3 className="font-serif text-2xl text-ink">{t(heading)}</h3>
            {photoGrid(featured)}
            {remaining.length > 0 && (
              <details className="mt-4 border-b border-border pb-3">
                <summary className="cursor-pointer py-2 text-sm text-ink">
                  {t("More renders")} ({remaining.length})
                </summary>
                {photoGrid(remaining)}
              </details>
            )}
          </section>
        );
      })}
    </div>
  );
}
