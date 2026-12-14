import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  FEATURED_PROJECTS,
  type FeaturedPhoto,
  type FeaturedProject,
  type PhotoKind,
} from "@/data/featured-gallery";

type Pos = "active" | "prev" | "next" | "far";

function posOf(i: number, active: number, n: number): Pos {
  const d = (i - active + n) % n;
  if (d === 0) return "active";
  if (d === 1) return "next";
  if (d === n - 1) return "prev";
  return "far";
}

/** The small variant is 800px on its longest side. */
const smallWidth = (p: FeaturedPhoto) =>
  p.width >= p.height ? 800 : Math.round((800 * p.width) / p.height);

const pad = (n: number) => String(n).padStart(2, "0");

function KindBadge({ kind, className = "" }: { kind: PhotoKind; className?: string }) {
  const tone = kind === "Architectural render" ? "bg-clay text-teal-deep" : "bg-teal-deep/90 text-ivory";
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.24em] ${tone} ${className}`}
    >
      {kind}
    </span>
  );
}

const roundBtn =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center border transition disabled:opacity-40";

export function FeaturedGallery() {
  const total = FEATURED_PROJECTS.length;
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState<{ project: number; photo: number } | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const opener = useRef<HTMLElement | null>(null);

  const openViewer = (project: number, from: HTMLElement) => {
    opener.current = from;
    setViewer({ project, photo: 0 });
  };

  const go = useCallback((delta: number) => setActive((a) => (a + delta + total) % total), [total]);

  // Keep keyboard focus on the visible active card when it changes.
  useEffect(() => {
    const focused = document.activeElement;
    if (focused && cardRefs.current.some((el) => el === focused)) {
      cardRefs.current[active]?.focus({ preventScroll: true });
    }
  }, [active]);

  const current = FEATURED_PROJECTS[active];
  const cover = current?.photos[0];
  if (!current || !cover) return null;

  return (
    <div
      className="mt-12"
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={(e) => {
        // Keys pressed inside the photo viewer bubble here through React; ignore them.
        if (!e.currentTarget.contains(e.target as Node)) return;
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      }}
    >
      <div
        className="fg-stage"
        onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; swiped.current = false; }}
        onPointerUp={(e) => {
          const start = drag.current;
          drag.current = null;
          if (!start) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            swiped.current = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => { drag.current = null; }}
      >
        {FEATURED_PROJECTS.map((project, i) => {
          const photo = project.photos[0];
          if (!photo) return null;
          const pos = posOf(i, active, total);
          return (
            <button
              key={project.slug}
              type="button"
              ref={(el) => { cardRefs.current[i] = el; }}
              data-pos={pos}
              className="fg-card"
              aria-label={
                pos === "active"
                  ? `Open ${project.name} photos (${project.photos.length}). Cover: ${photo.kind}`
                  : `Show ${project.name}. Cover: ${photo.kind}`
              }
              onClick={(e) => {
                if (swiped.current) { swiped.current = false; return; }
                if (pos === "active") openViewer(i, e.currentTarget);
                else setActive(i);
              }}
            >
              <img
                src={photo.small}
                srcSet={`${photo.small} ${smallWidth(photo)}w, ${photo.large} ${photo.width}w`}
                sizes="(min-width: 1280px) 780px, (min-width: 768px) 64vw, 100vw"
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="fg-card-img absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-teal-deep/90 via-teal-deep/10 to-transparent" aria-hidden="true" />
              <span className="fg-dim" aria-hidden="true" />
              <KindBadge kind={photo.kind} className="absolute left-4 top-4 md:left-5 md:top-5" />
              <span className="absolute inset-x-0 bottom-0 block p-5 md:p-7">
                <span className="block font-serif text-2xl leading-tight text-ivory md:text-4xl">{project.name}</span>
                <span className="mt-2 block text-[0.62rem] uppercase tracking-[0.26em] text-clay-soft">
                  {photo.kind} · {photo.caption}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="min-w-0" aria-live="polite">
          <p className="text-[0.68rem] uppercase tracking-[0.26em] text-ink/60">
            Project {pad(active + 1)} / {pad(total)}
          </p>
          <h3 className="mt-2 font-serif text-3xl leading-tight text-ink md:text-4xl">{current.name}</h3>
          <p className="mt-2 text-[0.68rem] uppercase tracking-[0.24em] text-clay">
            {cover.kind} <span className="text-ink/50">· {current.photos.length} {current.photos.length === 1 ? "photo" : "photos"}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" aria-label="Previous project" onClick={() => go(-1)} className={`${roundBtn} border-ink/25 text-ink hover:border-clay hover:bg-clay hover:text-ivory`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next project" onClick={() => go(1)} className={`${roundBtn} border-ink/25 text-ink hover:border-clay hover:bg-clay hover:text-ivory`}>
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => openViewer(active, e.currentTarget)}
            className="inline-flex h-12 items-center gap-2 bg-teal px-5 text-[0.68rem] uppercase tracking-[0.24em] text-ivory transition hover:bg-clay"
          >
            {current.photos.length === 1 ? "View photo" : "View photos"}
          </button>
          {current.detailSlug && (
            <Link
              to="/projects/$slug"
              params={{ slug: current.detailSlug }}
              className="inline-flex h-12 items-center gap-2 border-b border-ink text-[0.68rem] uppercase tracking-[0.24em] text-ink transition hover:border-clay hover:text-clay"
            >
              Project page <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-6">
        {FEATURED_PROJECTS.map((project, i) => (
          <button
            key={project.slug}
            type="button"
            aria-current={i === active ? "true" : undefined}
            onClick={() => setActive(i)}
            className={`px-4 py-2 text-[0.68rem] uppercase tracking-[0.24em] border transition ${i === active ? "bg-teal border-teal text-ivory" : "border-ink/25 text-ink/70 hover:border-clay hover:text-clay"}`}
          >
            {project.name}
          </button>
        ))}
      </div>

      <ProjectViewer
        project={viewer ? FEATURED_PROJECTS[viewer.project] : undefined}
        index={viewer?.photo ?? 0}
        onIndex={(photo) => setViewer((v) => (v ? { ...v, photo } : v))}
        onClose={() => setViewer(null)}
        onRestoreFocus={() => opener.current?.focus({ preventScroll: true })}
      />
    </div>
  );
}

function ProjectViewer({
  project,
  index,
  onIndex,
  onClose,
  onRestoreFocus,
}: {
  project: FeaturedProject | undefined;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  onRestoreFocus: () => void;
}) {
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = project?.photos.length ?? 0;
  const photo: FeaturedPhoto | undefined = project?.photos[index];
  const many = count > 1;

  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [index, project]);

  const step = (delta: number) => {
    if (many) onIndex((index + delta + count) % count);
  };

  return (
    <Dialog.Root open={Boolean(project && photo)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-teal-deep" />
        {project && photo && (
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => { e.preventDefault(); onRestoreFocus(); }}
            className="fixed inset-0 z-[101] flex flex-col text-ivory outline-hidden"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
            }}
          >
            <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 md:px-8 md:py-5">
              <div className="min-w-0">
                <Dialog.Title className="truncate font-serif text-xl text-ivory md:text-2xl">{project.name}</Dialog.Title>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.26em] text-clay-soft" aria-live="polite">
                  Photo {index + 1} of {count}
                </p>
              </div>
              <Dialog.Close className="inline-flex h-11 shrink-0 items-center gap-2 border border-ivory/40 px-4 text-[0.68rem] uppercase tracking-[0.24em] text-ivory transition hover:border-clay-soft hover:text-clay-soft">
                Close <X className="h-4 w-4" />
              </Dialog.Close>
            </header>

            <figure className="flex min-h-0 flex-1 flex-col">
              <div className="flex min-h-0 flex-1 items-center justify-center px-4 md:px-8">
                <img
                  key={photo.id}
                  src={photo.large}
                  srcSet={`${photo.small} ${smallWidth(photo)}w, ${photo.large} ${photo.width}w`}
                  sizes="100vw"
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  decoding="async"
                  className="h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-center gap-3 px-4 pt-4 text-center md:px-8">
                <KindBadge kind={photo.kind} className={photo.kind === "Architectural render" ? "" : "border border-ivory/30"} />
                <span className="font-serif-alt text-lg text-ivory/90">{photo.caption}</span>
              </figcaption>
            </figure>

            {many && (
              <div className="px-4 pb-4 pt-4 md:px-8 md:pb-6">
                <div className="flex items-center justify-center gap-4">
                  <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${roundBtn} border-ivory/40 text-ivory hover:border-clay-soft hover:text-clay-soft`}>
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="min-w-16 text-center text-[0.68rem] uppercase tracking-[0.26em] text-ivory/70" aria-hidden="true">
                    {pad(index + 1)} / {pad(count)}
                  </span>
                  <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${roundBtn} border-ivory/40 text-ivory hover:border-clay-soft hover:text-clay-soft`}>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1 md:justify-center">
                  {project.photos.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      ref={(el) => { thumbRefs.current[i] = el; }}
                      aria-label={`Photo ${i + 1}: ${p.kind}, ${p.caption}`}
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => onIndex(i)}
                      className={`h-14 w-20 shrink-0 overflow-hidden border-2 transition ${i === index ? "border-clay opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}
                    >
                      <img src={p.small} alt="" width={80} height={56} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
            {!many && <div className="pb-6" />}
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
