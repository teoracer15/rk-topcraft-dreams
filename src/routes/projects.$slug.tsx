import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ProjectViewer } from "@/components/FeaturedGallery";
import { FEATURED_PROJECTS, photoHeadings, type FeaturedPhoto, type FeaturedProject } from "@/data/featured-gallery";
import { ArrowUpRight, ChevronLeft, Expand, MessageCircle, MapPin } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/current-projects";
import { StatusBadge } from "@/components/CurrentProjectCard";

import { whatsappLink } from "@/lib/site-contact";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project not found — RK Topcraft" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.project;
    return {
      meta: [
        { title: `${p.name} — RK Topcraft` },
        { name: "description", content: p.summary },
        { property: "og:title", content: `${p.name} — RK Topcraft` },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: ProjectDetail,
  notFoundComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 text-center">
      <div>
        <p className="eyebrow text-clay">Not found</p>
        <h1 className="mt-4 font-serif text-5xl text-ink">Project not found</h1>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 border border-ink px-6 py-3 text-xs uppercase tracking-[0.24em] text-ink hover:bg-ink hover:text-ivory transition"
        >
          Back to Current Projects
        </Link>
      </div>
    </div>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const collection = FEATURED_PROJECTS.find(({ slug }) => slug === project.slug);
  const lead = collection?.photos[0];
  const hero = lead?.kind === "Architectural render" ? lead : undefined;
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
      {/* Top bar */}
      <div className="border-b border-border/70 bg-ivory/85 backdrop-blur-md sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.28em] text-ink/70 hover:text-clay transition"
          >
            <ChevronLeft className="h-4 w-4" /> All current projects
          </Link>
          <Link to="/" className="font-serif text-xl text-ink">
            RK Topcraft
          </Link>
        </div>
      </div>

      {hero && (
        <div className="mx-auto max-w-7xl md:px-10 md:pt-6">
          <button
            type="button"
            aria-label={"Open architectural render, " + hero.caption}
            onClick={(event) => openPhoto(hero, event.currentTarget)}
            className="group relative block aspect-[3/2] w-full cursor-zoom-in overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-clay sm:aspect-video lg:aspect-[2/1]"
          >
            <img
              src={hero.large}
              srcSet={hero.small ? hero.small + " 800w, " + hero.large + " " + hero.width + "w" : undefined}
              sizes="(min-width: 1280px) 1200px, (min-width: 768px) calc(100vw - 80px), 100vw"
              width={hero.width}
              height={hero.height}
              alt={hero.alt}
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_35%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-4 right-4 grid size-10 place-items-center bg-ink/70 text-ivory group-hover:bg-ink">
              <Expand aria-hidden="true" className="size-4" />
            </span>
          </button>
        </div>
      )}

      <section className={`mx-auto max-w-7xl px-6 pb-10 md:px-10 ${hero ? "pt-7 md:pt-10" : "pt-16 md:pt-24"}`}>
        {project.status && <StatusBadge status={project.status} />}
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] text-ink max-w-4xl [&:not(:first-child)]:mt-5">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink/80">{project.summary}</p>
        {project.location && (
          <p className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
          <MapPin className="h-4 w-4" />
          {project.location}
        </p>
        )}
        <p className="mt-4 text-xs uppercase tracking-[0.24em] text-clay">
          {project.type}
        </p>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-4 md:px-10 md:pb-16">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-serif text-3xl text-ink">Project scope</h2>
            <div className="mt-6 space-y-6 font-sans text-base leading-relaxed text-ink/85">
              <p>{project.description}</p>
              {project.longDescription && <p>{project.longDescription}</p>}
            </div>
          </div>

          {facts.length > 0 && (
          <aside className="md:col-span-5">
            <div className="bg-card border border-border/70 p-8">
              <p className="eyebrow text-clay">Key facts</p>
              <dl className="mt-6 divide-y divide-border/70">
                {facts.map(([label, value]) => <Fact key={label} k={label} v={value} />)}
              </dl>
            </div>
          </aside>
          )}
        </div>
      </section>

      {collection && (
        <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-24">
          <h2 className="mb-8 border-t border-border pt-10 font-serif text-4xl">
            {hero ? "Project gallery" : "Project photographs"}
          </h2>
          <CaseStudyPhotos collection={collection} hero={hero} onOpen={openPhoto} />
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
          <p className="eyebrow text-clay-soft">Enquire</p>
          <h2 className="mt-6 font-serif text-4xl md:text-6xl">
            {project.status ? "Interested in this " : "Want to discuss a "}
            <em className="text-clay-soft">{project.status ? "property" : "similar project"}</em>?
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-sans text-base text-ivory/80">
            {project.status
              ? "Arrange a private viewing or request full specifications, plans and availability."
              : "Tell us what you are planning and where you are in the process."}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappLink("Hello RK Topcraft, I’d like to ask about " + project.name + ".")}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 bg-clay px-7 py-4 text-xs font-medium uppercase tracking-[0.24em] text-ivory hover:bg-clay-soft transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp us
            </a>
            <Link
              to="/"
              hash="contact"
              className="group inline-flex items-center gap-3 border border-ivory/40 px-7 py-4 text-xs font-medium uppercase tracking-[0.24em] text-ivory hover:bg-clay hover:border-clay transition"
            >
              Contact form
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Other projects */}
      {PROJECTS.length > 1 && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <p className="eyebrow text-clay">More current projects</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PROJECTS.filter((p) => p.slug !== project.slug).map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="border border-border/70 p-6 hover:border-clay transition"
              >
                <p className="text-[0.6rem] uppercase tracking-[0.28em] text-ink/60">
                  {p.location ?? p.type}
                </p>
                <p className="mt-3 font-serif text-2xl text-ink">{p.name}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between py-4 gap-6">
      <dt className="text-[0.6rem] uppercase tracking-[0.28em] text-ink/55">
        {k}
      </dt>
      <dd className="font-serif text-lg text-ink text-right">{v}</dd>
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
  const groups = Object.entries(photoHeadings).flatMap(([kind, heading], groupIndex) => {
    const photos = collection.photos.filter((photo) => photo !== hero && photo.kind === kind);
    return photos.length ? [{ id: "project-photo-group-" + groupIndex, kind, heading, photos }] : [];
  });

  function photoGrid(photos: FeaturedProject["photos"]) {
    return (
      <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.id}>
            <button type="button" className="group h-full w-full border border-border bg-ivory text-left focus-visible:outline-2 focus-visible:outline-clay"
              aria-label={"Open photo, " + photo.caption}
              onClick={(event) => onOpen(photo, event.currentTarget)}>
              <img src={photo.small ?? photo.large} alt={photo.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-muted object-cover" />
              <span className="block p-3 text-xs leading-snug text-ink group-hover:text-teal sm:text-sm">{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="space-y-10">
      {groups.length > 1 && (
        <nav aria-label="Photo categories" className="flex flex-wrap gap-2">
          {groups.map(({ id, heading }) => (
            <a key={id} href={"#" + id} className="inline-flex min-h-10 items-center border border-border px-3 text-sm text-ink hover:border-clay">
              {heading}
            </a>
          ))}
        </nav>
      )}
      {groups.map(({ id, kind, heading, photos }) => {
        const featured = kind === "Architectural render" ? photos.slice(0, 6) : photos;
        const remaining = photos.slice(featured.length);
        return (
          <section key={kind} id={id} aria-label={heading} className="scroll-mt-24">
            <h3 className="font-serif text-2xl text-ink">{heading}</h3>
            {photoGrid(featured)}
            {remaining.length > 0 && (
              <details className="mt-4 border-b border-border pb-3">
                <summary className="cursor-pointer py-2 text-sm text-ink">See {remaining.length} more renders</summary>
                {photoGrid(remaining)}
              </details>
            )}
          </section>
        );
      })}
    </div>
  );
}
