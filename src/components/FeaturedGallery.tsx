import { useLanguage } from "@/lib/language";
import { useEffect, useRef, useState } from "react";
import { PhotoDate } from "@/components/ProjectFeatures";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  LayoutGrid,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  type FeaturedPhoto,
  type FeaturedProject,
} from "@/data/featured-gallery";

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
  const { t, locale } = useLanguage();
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
                to="/{-$lang}/projects/$slug"
                params={{ lang: locale, slug: project.slug }}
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
  const start = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const [strip, setStrip] = useState(false);
  const [zoom, setZoom] = useState(false);
  const count = project?.photos.length ?? 0;
  const photo = project?.photos[index];
  const many = count > 1;

  useEffect(() => {
    if (!photo) {
      setStrip(false);
      setZoom(false);
    }
    if (strip) thumbRefs.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [index, photo, strip]);

  function select(i: number) {
    setZoom(false);
    onIndex(i);
  }
  function step(delta: number) {
    if (many) select((index + delta + count) % count);
  }
  function toggleZoom(x = 0.5, y = 0.5) {
    const box = stage.current;
    if (!box) return;
    setZoom(!zoom);
    if (!zoom)
      requestAnimationFrame(() => {
        box.scrollLeft = x * box.scrollWidth - box.clientWidth / 2;
        box.scrollTop = y * box.scrollHeight - box.clientHeight / 2;
      });
  }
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
            className="rk-viewer fixed inset-0 z-[101] text-ivory outline-hidden"
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              onRestoreFocus();
            }}
            onEscapeKeyDown={(e) => {
              if (zoom) {
                e.preventDefault();
                setZoom(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                step(e.key === "ArrowRight" ? 1 : -1);
              }
            }}
          >
            <header className="rk-tools">
              <Dialog.Title className="min-w-0 truncate font-serif text-lg md:text-2xl">
                {t(project.name)}
              </Dialog.Title>
              <span className="rk-counter" aria-live="polite">
                <span className="sr-only">{t("Photo")} </span>
                {index + 1} / {count}
              </span>
              <div className="flex items-center ml-auto">
                {many && (
                  <button
                    type="button"
                    aria-label={t("Thumbnails")}
                    title={t("Thumbnails")}
                    aria-pressed={strip}
                    onClick={() => setStrip(!strip)}
                  >
                    <LayoutGrid size={18} />
                  </button>
                )}
                <button
                  type="button"
                  aria-label={t(zoom ? "Zoom out" : "Zoom in")}
                  title={t(zoom ? "Zoom out" : "Zoom in")}
                  onClick={() => toggleZoom()}
                >
                  {zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
                </button>
                <Dialog.Close aria-label={t("Close")} title={t("Close")}>
                  <X size={21} />
                </Dialog.Close>
              </div>
            </header>
            <figure className="rk-frame">
              <div
                className="rk-stage"
                data-zoom={zoom}
                ref={stage}
                onPointerDown={(e) => {
                  if (!e.isPrimary || e.button !== 0) {
                    start.current = null;
                    return;
                  }
                  const box = e.currentTarget;
                  start.current = {
                    x: e.clientX,
                    y: e.clientY,
                    left: box.scrollLeft,
                    top: box.scrollTop,
                  };
                  box.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const pos = start.current;
                  if (!zoom || !pos || !e.isPrimary) return;
                  e.currentTarget.scrollLeft = pos.left + pos.x - e.clientX;
                  e.currentTarget.scrollTop = pos.top + pos.y - e.clientY;
                }}
                onPointerCancel={() => {
                  start.current = null;
                }}
                onPointerUp={(e) => {
                  if (!start.current) return;
                  const dx = e.clientX - start.current.x,
                    dy = e.clientY - start.current.y;
                  start.current = null;
                  if (!zoom && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3)
                    step(dx < 0 ? 1 : -1);
                  else if (Math.hypot(dx, dy) < 7) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    toggleZoom(
                      (e.clientX - rect.left) / rect.width,
                      (e.clientY - rect.top) / rect.height,
                    );
                  }
                }}
              >
                <div className="rk-canvas" key={photo.id}>
                  <img
                    key={photo.id}
                    src={photo.large}
                    onLoad={(e) => {
                      const image = e.currentTarget;
                      image.parentElement?.style.setProperty(
                        "--photo-ratio",
                        String(image.naturalWidth / image.naturalHeight),
                      );
                    }}
                    alt={t(photo.caption)}
                    draggable={false}
                    decoding="async"
                  />
                </div>
              </div>
              <figcaption className="rk-caption" aria-live="polite">
                <span>{t(photo.kind)}</span>
                <span>{t(photo.caption)}</span>
                <PhotoDate photo={photo} />
              </figcaption>
              {many && (
                <>
                  <button
                    type="button"
                    className="rk-arrow rk-prev"
                    aria-label={t("Previous photo")}
                    onClick={() => step(-1)}
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    className="rk-arrow rk-next"
                    aria-label={t("Next photo")}
                    onClick={() => step(1)}
                  >
                    <ChevronRight />
                  </button>
                </>
              )}
            </figure>
            {many && strip && (
              <div className="flex shrink-0 gap-2 overflow-x-auto px-3 pb-2">
                {project.photos.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    ref={(el) => {
                      thumbRefs.current[i] = el;
                    }}
                    aria-current={i === index ? "true" : undefined}
                    aria-label={
                      t("Photo") + " " + (i + 1) + " · " + t(p.kind) + ", " + t(p.caption)
                    }
                    onClick={() => select(i)}
                    className={
                      "h-14 w-20 shrink-0 overflow-hidden border-2 " +
                      (i === index
                        ? "border-clay"
                        : "border-transparent opacity-60 hover:opacity-100")
                    }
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
            )}
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
