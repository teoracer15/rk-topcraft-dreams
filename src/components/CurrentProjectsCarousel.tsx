import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { getProjectCover, PROJECTS } from "@/data/current-projects";

const control =
  "inline-flex size-11 shrink-0 items-center justify-center border border-border bg-ivory text-ink transition-colors hover:border-clay hover:text-teal focus-visible:outline-2 focus-visible:outline-clay";

export function CurrentProjectsCarousel() {
  const [viewport, api] = useEmblaCarousel({
    align: "center",
    loop: true,
    watchFocus: false,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0, watchDrag: false } },
  });
  const [active, setActive] = useState(0);
  const current = PROJECTS[active];

  useEffect(() => {
    if (!api) return;
    const select = () => setActive(api.selectedScrollSnap());
    select();
    api.on("select", select).on("reInit", select);
    return () => { api.off("select", select).off("reInit", select); };
  }, [api]);

  function step(direction: -1 | 1) {
    if (!api) return;
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (direction === -1) api.scrollPrev(jump);
    else api.scrollNext(jump);
  }

  return (
    <div
      role="region"
      aria-label="Current Projects"
      aria-roledescription="carousel"
      className="mt-8"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div ref={viewport} className="overflow-hidden">
        <div className="-ml-4 flex touch-pan-y sm:-ml-5">
          {PROJECTS.map((project, i) => {
            const cover = getProjectCover(project);
            const selected = i === active;
            return (
              <div
                key={project.slug}
                aria-label={project.name + ", " + (i + 1) + " of " + PROJECTS.length}
                aria-roledescription="slide"
                role="group"
                aria-hidden={!selected}
                className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-[72%] sm:pl-5 lg:basis-[64%]"
              >
                <div className={selected ? "relative aspect-[4/3] overflow-hidden bg-teal-deep sm:aspect-[2/1] motion-safe:transition" : "relative aspect-[4/3] overflow-hidden bg-teal-deep opacity-65 sm:aspect-[2/1] motion-safe:scale-95 motion-safe:transition"}>
                  {cover?.src && (
                    <img
                      src={cover.src}
                      alt={cover.alt ?? project.name}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className={cover?.src ? "absolute inset-x-0 bottom-0 flex min-h-24 flex-col justify-end gap-2 bg-gradient-to-t from-teal-deep/95 to-transparent p-4 sm:p-6" : "absolute inset-0 flex flex-col justify-center gap-2 p-6 sm:p-10"}>
                    <span className="text-xs font-medium text-ivory">{cover?.kind ?? project.type}</span>
                    <h3 className="font-serif text-2xl leading-tight text-ivory sm:text-4xl">{project.name}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
        <div className="min-w-0 flex-1 basis-52">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="sr-only">{current.name}, </span>{active + 1} of {PROJECTS.length}
          </p>
          <p className="mt-1 text-sm text-ink">{current.summary}</p>
          <Link
            to="/projects/$slug"
            params={{ slug: current.slug }}
            aria-label={"View project, " + current.name}
            className="mt-2 inline-flex min-h-10 items-center gap-1 border-b border-ink/35 text-sm text-ink hover:border-clay hover:text-teal"
          >
            View project <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="flex gap-2">
          <button type="button" className={control} aria-label="Previous project" disabled={!api} onClick={() => step(-1)}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" className={control} aria-label="Next project" disabled={!api} onClick={() => step(1)}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
