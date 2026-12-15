import { isForSale } from "@/lib/site-contact";
import { useLanguage } from "@/lib/language";
import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { getProjectCover, PROJECTS } from "@/data/current-projects";
import { FEATURED_PROJECTS } from "@/data/featured-gallery";

const control =
  "inline-flex size-12 shrink-0 items-center justify-center border border-ink/25 bg-ivory text-ink transition-colors hover:border-teal hover:bg-teal hover:text-ivory focus-visible:outline-2 focus-visible:outline-clay disabled:opacity-40";

const esteponaPhotos =
  FEATURED_PROJECTS.find(({ slug }) => slug === "estepona-apartment")?.photos ?? [];

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CurrentProjectsCarousel() {
  const { t, locale } = useLanguage();
  const [viewport, api] = useEmblaCarousel({
    align: "center",
    loop: true,
    duration: 32,
    watchFocus: false,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0, watchDrag: false } },
  });
  const [active, setActive] = useState(0);
  const [esteponaId, setEsteponaId] = useState("estepona-kitchen");
  const pictureLinks = useRef<Array<HTMLAnchorElement | null>>([]);
  const current = PROJECTS[active];

  useEffect(() => {
    if (!api) return;
    const saved = history.state?.rkSlide;
    if (typeof saved === "number") api.scrollTo(saved, true);
    const select = () => {
      const next = api.selectedScrollSnap();
      if (pictureLinks.current.includes(document.activeElement as HTMLAnchorElement)) {
        requestAnimationFrame(() => pictureLinks.current[next]?.focus({ preventScroll: true }));
      }
      setActive(next);
      history.replaceState({ ...history.state, rkSlide: next }, "");
    };
    select();
    api.on("select", select).on("reInit", select);
    return () => {
      api.off("select", select).off("reInit", select);
    };
  }, [api]);

  function step(direction: -1 | 1) {
    if (!api) return;
    if (direction === -1) api.scrollPrev(reduceMotion());
    else api.scrollNext(reduceMotion());
  }

  return (
    <div
      role="region"
      aria-label={t("Current Projects")}
      aria-roledescription={t("carousel")}
      className="mt-8"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div ref={viewport} className="rk-project-viewport overflow-hidden pb-6">
        <div className="-ml-4 flex touch-pan-y sm:-ml-5">
          {PROJECTS.map((project, i) => {
            const cover = getProjectCover(project);
            const selected = i === active;
            const relative = (i - active + PROJECTS.length) % PROJECTS.length;
            const position = selected
              ? "selected"
              : relative === PROJECTS.length - 1
                ? "before"
                : "after";
            const selectedPhoto =
              project.slug === "estepona-apartment" && selected
                ? esteponaPhotos.find(({ id }) => id === esteponaId)
                : undefined;
            const image =
              selectedPhoto?.large ?? (selected ? cover?.largeSrc : undefined) ?? cover?.src;
            const focus =
              project.slug === "estepona-apartment" && selectedPhoto?.id !== "estepona-roof-terrace"
                ? "object-[50%_44%]"
                : "object-center";
            return (
              <div
                key={project.slug}
                aria-label={t(project.name) + ", " + (i + 1) + " / " + PROJECTS.length}
                aria-roledescription={t("slide")}
                role="group"
                aria-hidden={!selected}
                className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-[72%] sm:pl-5 lg:basis-[69%]"
              >
                <Link
                  viewTransition
                  to="/{-$lang}/projects/$slug"
                  params={{ lang: locale, slug: project.slug }}
                  aria-label={t("View project") + " · " + t(project.name)}
                  ref={(link) => {
                    pictureLinks.current[i] = link;
                  }}
                  tabIndex={selected ? 0 : -1}
                  data-position={position}
                  className="rk-project-card group block aspect-[4/3] cursor-pointer focus-visible:-outline-offset-4 sm:aspect-[2/1]"
                >
                  {image && (
                    <img
                      style={{ viewTransitionName: "project-" + project.slug }}
                      key={image}
                      src={image}
                      alt={t(selectedPhoto?.caption ?? cover?.label ?? project.name)}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className={"rk-project-photo h-full w-full object-cover " + focus}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 grid size-11 place-items-center border border-ivory/50 bg-teal-deep/75 text-ivory transition-colors group-hover:border-clay group-hover:bg-clay group-hover:text-teal-deep group-focus-visible:bg-clay group-focus-visible:text-teal-deep sm:right-6 sm:top-6"
                  >
                    <ArrowUpRight className="size-5" />
                  </span>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex min-h-28 flex-col justify-end gap-1 bg-gradient-to-t from-teal-deep via-teal-deep/65 to-transparent p-4 sm:p-6">
                    <span className="text-xs font-medium text-clay-soft">
                      {t(cover?.kind ?? project.type)} ·{" "}
                      {t(isForSale(project.slug) ? "For sale" : "Private commission")}
                    </span>
                    <h3 className="font-serif text-2xl leading-tight text-ivory sm:text-4xl">
                      {t(project.name)}
                    </h3>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
        <div className="min-w-0 flex-1 basis-52">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="sr-only">{t(current.name)}, </span>
            {active + 1} / {PROJECTS.length}
          </p>
          <p className="mt-1 text-sm text-ink">{t(current.summary)}</p>
          <Link
            viewTransition
            to="/{-$lang}/projects/$slug"
            params={{ lang: locale, slug: current.slug }}
            aria-label={t("View project") + ", " + t(current.name)}
            className="mt-2 inline-flex min-h-10 items-center gap-1 border-b border-ink/35 text-sm text-ink hover:border-clay hover:text-teal"
          >
            {t("View project")} <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={control}
            aria-label={t("Previous project")}
            disabled={!api}
            onClick={() => step(-1)}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            className={control}
            aria-label={t("Next project")}
            disabled={!api}
            onClick={() => step(1)}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
        {current.slug === "estepona-apartment" && (
          <div
            className="flex w-full flex-wrap gap-2"
            role="group"
            aria-label={t("Estepona progress photos")}
          >
            {esteponaPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                aria-label={t(photo.caption)}
                aria-pressed={photo.id === esteponaId}
                className="h-16 w-20 overflow-hidden border-2 border-transparent bg-teal-deep aria-pressed:border-clay sm:w-24"
                onClick={() => setEsteponaId(photo.id)}
              >
                <img
                  src={photo.small ?? photo.large}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
