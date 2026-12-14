import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ProjectViewer } from "@/components/FeaturedGallery";
import { FEATURED_PROJECTS, type FeaturedProject } from "@/data/featured-gallery";
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, MapPin, X } from "lucide-react";
import { getProjectBySlug, PROJECTS, type GalleryImage } from "@/data/current-projects";
import { PlaceholderImage, StatusBadge } from "@/components/CurrentProjectCard";

const WA_LINK =
  "https://wa.me/34699757950?text=Hello%20RK%20Topcraft%2C%20I%27d%20like%20to%20discuss%20a%20project.";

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

      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-10 md:px-10 md:pt-24">
        {project.status && <StatusBadge status={project.status} />}
        <h1 className="mt-6 font-serif text-5xl md:text-7xl leading-[1.02] text-ink max-w-4xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl font-serif-alt text-xl leading-relaxed text-ink/80">{project.summary}</p>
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
            <div className="mt-6 space-y-6 font-serif-alt text-xl leading-relaxed text-ink/85">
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
          <h2 className="mb-8 border-t border-border pt-10 font-serif text-4xl">Project photographs</h2>
          <CaseStudyPhotos collection={collection} />
          {project.status && (
            <details className="mt-10 border-y border-border py-5">
              <summary className="cursor-pointer font-serif text-xl">Additional project images</summary>
              <div className="mt-6"><Gallery images={project.gallery} /></div>
            </details>
          )}
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-border/70 bg-teal-deep text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32 text-center">
          <p className="eyebrow text-clay-soft">Enquire</p>
          <h2 className="mt-6 font-serif text-4xl md:text-6xl">
            {project.status ? "Interested in this " : "Want to discuss a "}
            <em className="text-clay-soft">{project.status ? "property" : "similar project"}</em>?
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-serif-alt text-lg text-ivory/80">
            {project.status
              ? "Arrange a private viewing or request full specifications, plans and availability."
              : "Tell us what you are planning and where you are in the process."}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WA_LINK}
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

function LazyImg({
  src,
  alt,
  className = "",
  sizes,
  eager = false,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      // @ts-expect-error - fetchpriority is a valid HTML attr, not yet in React types on all versions
      fetchpriority={priority ? "high" : "auto"}
      onLoad={() => setLoaded(true)}
      className={`${className} transition-[opacity,filter,transform] duration-500 ease-out ${
        loaded ? "opacity-100 blur-0" : "opacity-0 blur-md scale-[1.02]"
      }`}
    />
  );
}

const photoGroups = [
  ["Site photograph", "Site photography"],
  ["Construction progress", "Construction progress"],
  ["Architectural render", "Architectural renders"],
] as const;

function CaseStudyPhotos({ collection }: { collection: FeaturedProject }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);

  return (
    <div className="space-y-10">
      {photoGroups.map(([kind, heading]) => {
        const photos = collection.photos.filter((photo) => photo.kind === kind);
        if (!photos.length) return null;
        return (
          <section key={kind} aria-label={heading}>
            <h3 className="font-serif text-2xl text-ink">{heading}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {photos.map((photo) => (
                <li key={photo.id}>
                  <button
                    type="button"
                    className="group h-full w-full border border-border bg-ivory text-left focus-visible:outline-2 focus-visible:outline-clay"
                    aria-label={"Open photo, " + photo.caption}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setIndex(collection.photos.indexOf(photo));
                    }}
                  >
                    <img
                      src={photo.small ?? photo.large}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full bg-muted object-cover"
                    />
                    <span className="block p-3 text-xs leading-snug text-ink group-hover:text-teal sm:text-sm">
                      {photo.caption}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <ProjectViewer
        project={index === null ? undefined : collection}
        index={index ?? 0}
        onIndex={setIndex}
        onClose={() => setIndex(null)}
        onRestoreFocus={() => opener.current?.focus({ preventScroll: true })}
      />
    </div>
  );
}

function Gallery({
  images,
}: {
  images: GalleryImage[];
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [entering, setEntering] = useState(false);
  const total = images.length;

  const open = (i: number) => {
    setLightbox(i);
    setEntering(true);
    requestAnimationFrame(() => setEntering(false));
  };

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((i) => (i === null ? 0 : (i + 1) % total));
      if (e.key === "ArrowLeft")
        setLightbox((i) => (i === null ? 0 : (i - 1 + total) % total));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, total]);

  // Prefetch neighbors of active lightbox image for instant next/prev
  useEffect(() => {
    if (lightbox === null) return;
    const neighbors = [
      images[(lightbox + 1) % total],
      images[(lightbox - 1 + total) % total],
    ];
    neighbors.forEach((n) => {
      if (n?.src) {
        const img = new Image();
        img.decoding = "async";
        img.src = n.src;
      }
    });
  }, [lightbox, images, total]);

  return (
    <div>
      {/* Masonry grid — all photos labelled */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]">
        {images.map((img, i) => (
          <figure
            key={i}
            onClick={() => open(i)}
            className="group relative mb-4 block break-inside-avoid overflow-hidden bg-secondary cursor-pointer"
          >
            {img.src ? (
              <LazyImg
                src={img.src}
                alt={img.alt ?? img.label}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                eager={i < 3}
                className="block w-full h-auto object-cover group-hover:scale-[1.05]"
              />
            ) : (
              <div className="aspect-[4/3]">
                <PlaceholderImage label={img.label} />
              </div>
            )}
            <div className="absolute top-3 left-3 bg-ink/80 text-ivory px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.28em]">
              {img.kind ?? (String(i + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0"))}
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 opacity-0 bg-gradient-to-t from-teal-deep/95 via-teal-deep/50 to-transparent p-5 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="text-[0.6rem] uppercase tracking-[0.28em] text-clay-soft">
                Photo {i + 1}
              </p>
              <h3 className="mt-1 font-serif text-lg text-ivory">
                {img.label}
              </h3>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div className="mt-10">
          <p className="eyebrow text-clay mb-4">Thumbnails</p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => open(idx)}
                aria-label={`Open ${img.label}`}
                title={img.label}
                className="group relative aspect-square overflow-hidden bg-secondary opacity-80 hover:opacity-100 hover:ring-2 hover:ring-clay transition"
              >
                {img.src ? (
                  <LazyImg
                    src={img.src}
                    alt={img.label}
                    sizes="120px"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[repeating-linear-gradient(45deg,#F2ECE0_0_8px,#EDE5D3_8px_16px)]">
                    <span className="text-[0.5rem] uppercase tracking-[0.24em] text-ink/50 px-1 text-center">
                      {img.label}
                    </span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightbox !== null && images[lightbox] && (
        <div
          className={`fixed inset-0 z-[100] bg-teal-deep/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 transition-opacity duration-300 ${
            entering ? "opacity-0" : "opacity-100"
          }`}
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={images[lightbox].label}
        >
          <button
            aria-label="Close"
            className="absolute top-6 right-6 h-11 w-11 flex items-center justify-center text-ivory hover:text-clay-soft"
            onClick={() => setLightbox(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <button
            aria-label="Previous"
            className="absolute left-4 md:left-8 h-11 w-11 flex items-center justify-center text-ivory hover:text-clay-soft"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i === null ? 0 : (i - 1 + total) % total));
            }}
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            aria-label="Next"
            className="absolute right-4 md:right-8 h-11 w-11 flex items-center justify-center text-ivory hover:text-clay-soft"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i === null ? 0 : (i + 1) % total));
            }}
          >
            <ChevronRight className="h-8 w-8" />
          </button>
          <figure
            className={`max-w-6xl max-h-full flex flex-col items-center transition-all duration-300 ease-out ${
              entering ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {images[lightbox].src ? (
              <LazyImg
                key={images[lightbox].src}
                src={images[lightbox].src!}
                alt={images[lightbox].alt ?? images[lightbox].label}
                eager
                priority
                className="max-h-[80vh] w-auto object-contain"
              />
            ) : (
              <div className="w-[min(90vw,900px)] aspect-[16/10]">
                <PlaceholderImage label={images[lightbox].label} />
              </div>
            )}
            <figcaption className="mt-4 text-center">
              <p className="text-[0.62rem] uppercase tracking-[0.28em] text-clay-soft">
                {String(lightbox + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </p>
              <h3 className="mt-1 font-serif text-2xl text-ivory">
                {images[lightbox].label}
              </h3>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
