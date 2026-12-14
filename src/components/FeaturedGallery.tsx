import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import {
  FEATURED_PROJECTS,
  type FeaturedPhoto,
  type FeaturedProject,
} from "@/data/featured-gallery";

function responsiveSources(photo: FeaturedPhoto) {
  if (!photo.small || !photo.width || !photo.height) return undefined;
  const smallWidth = Math.round((800 * photo.width) / Math.max(photo.width, photo.height));
  return photo.small + " " + smallWidth + "w, " + photo.large + " " + photo.width + "w";
}

const roundBtn =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center border transition disabled:opacity-40";

export function FeaturedGallery() {
  const [project, setProject] = useState<FeaturedProject | undefined>();
  const [index, setIndex] = useState(0);
  const opener = useRef<HTMLButtonElement>(null);

  return (
    <div className="mt-10">
      <ul aria-label="Project photo collections" className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((item, position) => {
          const cover = item.photos[0];
          const lead = position === 0;
          return (
            <li key={item.slug} className={lead ? "sm:col-span-2" : ""}>
              <article className="flex h-full flex-col overflow-hidden border border-border bg-ivory">
                <button
                  type="button"
                  aria-label={"Open " + item.name + " photos"}
                  className="group relative block h-56 w-full shrink-0 overflow-hidden bg-muted text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-clay lg:h-64"
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setIndex(0);
                    setProject(item);
                  }}
                >
                  <img
                    src={cover.large}
                    srcSet={responsiveSources(cover)}
                    sizes={lead ? "(min-width: 1280px) 800px, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                    width={cover.width}
                    height={cover.height}
                    alt={cover.alt}
                    loading="lazy"
                    decoding="async"
                    className={"h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]" + (lead ? " object-[center_70%]" : "")}
                  />
                  <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] bg-teal-deep px-3 py-1.5 text-[0.66rem] font-medium text-ivory">
                    {cover.kind}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 bg-ivory px-3 py-2 text-xs font-medium text-ink">
                    <Images aria-hidden="true" className="h-4 w-4" /> View photos
                  </span>
                </button>
                <div className="flex flex-1 items-start justify-between gap-4 px-5 py-5">
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-ink">{item.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.photos.length} {item.photos.length === 1 ? "photo" : "photos"}
                    </p>
                  </div>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: item.slug }}
                    aria-label={"View " + item.name + " project"}
                    className="inline-flex min-h-11 shrink-0 items-center gap-1 border-b border-ink/35 text-xs text-ink hover:border-clay hover:text-clay"
                  >
                    Project <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <ProjectViewer
        project={project}
        index={index}
        onIndex={setIndex}
        onClose={() => setProject(undefined)}
        onRestoreFocus={() => opener.current?.focus({ preventScroll: true })}
      />
    </div>
  );
}

export function ProjectViewer({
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
                  srcSet={responsiveSources(photo)}
                  sizes="100vw"
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  decoding="async"
                  className="h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-center gap-3 px-4 pt-4 text-center md:px-8">
                <span className="border border-ivory/35 px-3 py-1.5 text-xs text-ivory">{photo.kind}</span>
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
                    {index + 1} / {count}
                  </span>
                  <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${roundBtn} border-ivory/40 text-ivory hover:border-clay-soft hover:text-clay-soft`}>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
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
                      <img src={p.small ?? p.large} alt="" width={80} height={56} loading="lazy" decoding="async" className="h-full w-full object-cover" />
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
