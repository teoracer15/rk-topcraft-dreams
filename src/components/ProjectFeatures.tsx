import { useState } from "react";
import { photoDates, type FeaturedPhoto, type FeaturedProject } from "@/data/featured-gallery";
import facade from "@/assets/gr/villa-hero.jpg.asset.json";
import { useLanguage } from "@/lib/language";

const roca = "la-roca-de-san-diego";
type Stage = [label: string, image?: string];
const phases: Record<string, Stage[]> = {
  [roca]: [
    ["Design", "r019"],
    ["Structure", "r085"],
    ["Glazing", "r079"],
    ["Finishes", "r027"],
    ["Handover"],
  ],
  "la-paloma": [
    ["Design", "n101"],
    ["Concrete slab", "n034"],
    ["Reinforcement", "n043"],
    ["Structure"],
    ["Finishes"],
    ["Handover"],
  ],
  "valle-romano": [
    ["Design", "valle-poolside"],
    ["Groundworks", "n007"],
    ["Foundations", "img_4133"],
    ["Structure"],
    ["Finishes"],
    ["Handover"],
  ],
  "villa-aileens": [
    ["Excavation", "aileens-excavation-wide"],
    ["Foundations"],
    ["Structure"],
    ["Finishes"],
    ["Handover"],
  ],
  "estepona-apartment": [
    ["Kitchen", "estepona-kitchen"],
    ["Terrace", "estepona-roof-terrace"],
    ["Tiling", "estepona-tile-detail"],
    ["Handover"],
  ],
};

export function PhotoDate({ photo }: { photo: FeaturedPhoto }) {
  const { lang } = useLanguage();
  const date = photoDates[photo.id];
  if (!date) return null;
  return (
    <time dateTime={date} className="block text-xs tracking-wide">
      {new Date(date).toLocaleDateString(lang, { dateStyle: "medium", timeZone: "UTC" })}
    </time>
  );
}

type Room = [name: string, caption: string, x: number, y: number];
const plans: Record<string, Room[]> = {
  "valle-romano": [
    ["Kitchen", "View from the kitchen island", 35, 34],
    ["Living room", "Living area overlooking the terrace", 61, 34],
    ["Pool", "Poolside exterior", 55, 81],
  ],
  [roca]: [
    ["Living room", "Living room and dining area", 29, 30],
    ["Kitchen", "Kitchen island and timber cabinetry", 73, 30],
    ["Terrace", "Terrace lined with palms", 25, 72],
    ["Pool", "Pool at dusk", 68, 72],
  ],
  "la-paloma": [
    ["Living room", "Open-plan living area", 29, 30],
    ["Kitchen", "Kitchen and breakfast bar", 73, 30],
    ["Terrace", "Covered dining terrace", 25, 72],
    ["Pool", "Villa and pool", 68, 72],
  ],
};

type Props = {
  collection: FeaturedProject;
  onOpen: (photo: FeaturedPhoto, button: HTMLButtonElement) => void;
};

function RoomPlan({ collection, onOpen }: Props) {
  const { t } = useLanguage();
  const [selected, select] = useState(0);
  const rooms = plans[collection.slug];
  if (!rooms) return null;
  const measured = collection.slug === "valle-romano";
  const photo = collection.photos.find((item) => item.caption === rooms[selected][1]);
  if (!photo) return null;
  return (
    <section className="space-y-5">
      <h2 className="font-serif text-4xl">{t("Explore the spaces")}</h2>
      <div className="grid gap-6 md:grid-cols-[2fr_3fr]">
        <div>
          <div className={"rk-plan " + (measured ? "rk-drawing" : "rk-diagram")}>
            {rooms.map(([name, , x, y], i) => (
              <button
                type="button"
                key={name}
                style={{ left: x + "%", top: y + "%" }}
                aria-pressed={i === selected}
                aria-label={t(name)}
                onClick={() => select(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <p className="my-3 text-xs text-muted-foreground">
            {t(measured ? "Ground floor" : "Illustrative room guide · not to scale")}
          </p>
          <div className="flex flex-wrap gap-2">
            {rooms.map(([name], i) => (
              <button
                type="button"
                key={name}
                className="rk-choice"
                aria-pressed={i === selected}
                onClick={() => select(i)}
              >
                {i + 1} · {t(name)}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="text-left self-start"
          onClick={(e) => onOpen(photo, e.currentTarget)}
        >
          <img
            className="aspect-[3/2] w-full object-cover"
            loading="lazy"
            src={photo.large}
            alt={t(photo.caption)}
          />
          <span className="mt-3 block text-sm" aria-live="polite">
            {t(photo.kind)} · {t(photo.caption)}
          </span>
        </button>
      </div>
    </section>
  );
}

function Comparison({ site }: { site: FeaturedPhoto }) {
  const { t } = useLanguage();
  const [position, setPosition] = useState(50);
  return (
    <section>
      <h2 className="mb-6 font-serif text-4xl">{t("From design to site")}</h2>
      <div className="relative mx-auto aspect-[2/1] overflow-hidden bg-muted focus-within:ring-2 focus-within:ring-clay">
        <img
          src={facade.url}
          alt={t("Architectural render")}
          className="rk-elevation"
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 " + position + "%)" }}>
          <img src={site.large} alt={t(site.caption)} className="rk-site" loading="lazy" />
        </div>
        <div
          aria-hidden
          className="absolute inset-y-0 w-px bg-ivory"
          style={{ left: position + "%" }}
        >
          <span className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-ink">
            ↔
          </span>
        </div>
        <input
          aria-label={t("From design to site")}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.currentTarget.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <div className="mt-3 flex justify-between text-sm">
        <span>{t("Architectural render")}</span>
        <span>{t("Site photograph")}</span>
      </div>
    </section>
  );
}

export function ProjectFeatures({ collection, onOpen }: Props) {
  const { t } = useLanguage();
  const { photos, slug } = collection;
  const stages = phases[slug] ?? [];
  const [selected, select] = useState(() => stages.filter((stage) => stage[1]).length - 1);
  const site = photos.find((photo) => photo.id === "r097");
  const photo = photos.find((photo) => photo.id === stages[selected]?.[1]);
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-6 pb-14 md:px-10">
      {slug === roca && site && <Comparison site={site} />}
      <RoomPlan collection={collection} onOpen={onOpen} />
      {photo && (
        <section className="grid gap-6 border-t border-border pt-9 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="mb-6 font-serif text-4xl">{t("Construction timeline")}</h2>
            <ol className="border-l border-clay/60 pl-5">
              {stages.map(([label, id], i) => (
                <li key={label} className="py-1">
                  {id ? (
                    <button
                      className="rk-choice"
                      type="button"
                      aria-pressed={selected === i}
                      onClick={() => select(i)}
                    >
                      {t(label)}
                    </button>
                  ) : (
                    <span className="block px-3 py-2 text-sm text-muted-foreground">
                      {t(label)} · {t("Planned")}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <button
            type="button"
            className="self-start text-left"
            onClick={(e) => onOpen(photo, e.currentTarget)}
          >
            <img
              className="aspect-[16/10] w-full bg-secondary object-contain"
              src={photo.large}
              loading="lazy"
              alt={t(photo.caption)}
            />
            <span className="mt-3 block text-sm" aria-live="polite">
              {t(photo.kind)} · {t(photo.caption)}
              <PhotoDate photo={photo} />
            </span>
          </button>
        </section>
      )}
    </div>
  );
}
