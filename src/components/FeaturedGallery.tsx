import { useLanguage } from "@/lib/language";
import { useEffect, useRef, useState } from "react";
import { PhotoDate } from "@/components/ProjectFeatures";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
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

const selections = [
  [
    "Interiors",
    "valle-living",
    "r011",
    "valle-kitchen",
    "estepona-tile-detail",
    "valle-stair",
    "valle-bath-window",
  ],
  ["Exteriors", "r020", "n090", "r149", "valle-driveway", "n095", "valle-stone-facade"],
  ["Construction", "img_4133", "r079", "n034", "r085", "img_4164", "n043"],
];
const allPhotos = FEATURED_PROJECTS.flatMap((project) => project.photos);

export function FeaturedGallery() {
  const { t } = useLanguage();
  const [category, select] = useState(0);
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [title, ...ids] = selections[category];
  const photos = ids.flatMap((id) => allPhotos.filter((photo) => photo.id === id));
  return (
    <div className="mt-8">
      <div className="mb-6 flex flex-wrap gap-2">
        {selections.map(([name], i) => (
          <button
            type="button"
            className="rk-choice"
            key={name}
            aria-pressed={i === category}
            onClick={() => select(i)}
          >
            {t(name)}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, i) => {
          const project = FEATURED_PROJECTS.find((item) => item.photos.includes(photo))!;
          return (
            <article key={photo.id}>
              <button
                type="button"
                className="group block w-full overflow-hidden"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setIndex(i);
                }}
              >
                <img
                  className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
                  loading="lazy"
                  src={photo.small ?? photo.large}
                  alt={t(photo.caption)}
                />
              </button>
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="mt-3 flex items-center justify-between gap-3 hover:text-clay"
              >
                <span>
                  {t(project.name)} · {t(photo.kind)}
                </span>
                <ArrowUpRight className="size-4 shrink-0" />
              </Link>
            </article>
          );
        })}
      </div>
      <ProjectViewer
        project={index === null ? undefined : { slug: "portfolio", name: title, photos }}
        index={index ?? 0}
        onIndex={setIndex}
        onClose={() => setIndex(null)}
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
  const { t } = useLanguage();
  const start = useRef<{ x: number; y: number } | null>(null);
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
    <Dialog.Root
      open={Boolean(project && photo)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-teal-deep" />
        {project && photo && (
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              onRestoreFocus();
            }}
            className="fixed inset-0 z-[101] flex flex-col text-ivory outline-hidden"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                step(1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                step(-1);
              }
            }}
          >
            <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 md:px-8 md:py-5">
              <div className="min-w-0">
                <Dialog.Title className="truncate font-serif text-xl text-ivory md:text-2xl">
                  {t(project.name)}
                </Dialog.Title>
                <p
                  className="mt-1 text-[0.62rem] uppercase tracking-[0.26em] text-clay-soft"
                  aria-live="polite"
                >
                  {t("Photo")} {index + 1} / {count}
                </p>
              </div>
              <Dialog.Close className="inline-flex h-11 shrink-0 items-center gap-2 border border-ivory/40 px-4 text-[0.68rem] uppercase tracking-[0.24em] text-ivory transition hover:border-clay-soft hover:text-clay-soft">
                {t("Close")} <X className="h-4 w-4" />
              </Dialog.Close>
            </header>

            <figure className="flex min-h-0 flex-1 flex-col">
              <div
                className="flex min-h-0 flex-1 touch-pan-y touch-pinch-zoom items-center justify-center px-4 md:px-8"
                onPointerDown={(e) => {
                  if (!e.isPrimary || e.button !== 0) {
                    start.current = null;
                    return;
                  }
                  start.current = { x: e.clientX, y: e.clientY };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerCancel={() => {
                  start.current = null;
                }}
                onPointerUp={(e) => {
                  if (!start.current) return;
                  const dx = e.clientX - start.current.x;
                  const dy = e.clientY - start.current.y;
                  start.current = null;
                  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
                }}
              >
                <img
                  key={photo.id}
                  src={photo.large}
                  srcSet={responsiveSources(photo)}
                  sizes="100vw"
                  alt={t(photo.caption)}
                  draggable={false}
                  width={photo.width}
                  height={photo.height}
                  decoding="async"
                  className="h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-center gap-3 px-4 pt-4 text-center md:px-8">
                <span className="border border-ivory/35 px-3 py-1.5 text-xs text-ivory">
                  {t(photo.kind)}
                </span>
                <span className="text-sm text-ivory/90 md:text-base">{t(photo.caption)}</span>
                <PhotoDate photo={photo} />
              </figcaption>
            </figure>

            {many && (
              <div className="px-4 pb-4 pt-4 md:px-8 md:pb-6">
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    aria-label={t("Previous photo")}
                    onClick={() => step(-1)}
                    className={`${roundBtn} border-ivory/40 text-ivory hover:border-clay-soft hover:text-clay-soft`}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span
                    className="min-w-16 text-center text-[0.68rem] uppercase tracking-[0.26em] text-ivory/70"
                    aria-hidden="true"
                  >
                    {index + 1} / {count}
                  </span>
                  <button
                    type="button"
                    aria-label={t("Next photo")}
                    onClick={() => step(1)}
                    className={`${roundBtn} border-ivory/40 text-ivory hover:border-clay-soft hover:text-clay-soft`}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                  {project.photos.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      ref={(el) => {
                        thumbRefs.current[i] = el;
                      }}
                      aria-label={`${t("Photo")} ${i + 1} · ${t(p.kind)}, ${t(p.caption)}`}
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => onIndex(i)}
                      className={`h-14 w-20 shrink-0 overflow-hidden border-2 transition ${i === index ? "border-clay opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}
                    >
                      <img
                        src={p.small ?? p.large}
                        alt=""
                        width={80}
                        height={56}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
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
