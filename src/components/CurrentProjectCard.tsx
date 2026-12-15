import { useLanguage } from "@/lib/language";
import { isForSale } from "@/lib/site-contact";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { getProjectCover, type CurrentProject, type ProjectStatus } from "@/data/current-projects";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  "In Progress": "bg-teal-deep text-ivory",
  "Nearing Completion": "bg-clay text-ivory",
  Completed: "bg-olive text-ivory",
  Sold: "bg-ink text-ivory",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { t } = useLanguage();
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.28em] ${STATUS_STYLES[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {t(status)}
    </span>
  );
}

export function CurrentProjectCard({ project }: { project: CurrentProject }) {
  const { t, locale } = useLanguage();
  const cover = getProjectCover(project);
  return (
    <Link
      to="/{-$lang}/projects/$slug"
      params={{ lang: locale, slug: project.slug }}
      className="group flex flex-col bg-card border border-border/70 overflow-hidden transition-all duration-500 hover:border-clay hover:shadow-[0_30px_60px_-30px_rgba(20,27,45,0.35)] motion-safe:hover:-translate-y-1"
    >
      {cover && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
          {cover?.src ? (
            <img
              src={cover.src}
              alt={t(cover.label)}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
            />
          ) : (
            <PlaceholderImage label={cover?.label ?? "Cover image"} />
          )}
          <div className="absolute inset-x-4 top-4 flex flex-wrap items-start gap-2">
            {project.status && <StatusBadge status={project.status} />}
            {cover?.kind && (!project.status || cover.kind === "Architectural render") && (
              <span className="bg-teal-deep px-3 py-1.5 text-xs text-ivory">{t(cover.kind)}</span>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="eyebrow text-clay">{t(project.type)}</p>
        <h3 className="mt-4 font-serif text-3xl leading-tight text-ink">{t(project.name)}</h3>
        <p className="mt-2 text-sm">
          {t(isForSale(project.slug) ? "For sale" : "Private commission")}
        </p>
        {project.location && (
          <p className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
            {t(project.location)}
          </p>
        )}
        <p className="mb-6 mt-6 font-sans text-sm leading-relaxed text-ink/80">
          {t(project.summary)}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-5">
          <span className="text-[0.68rem] uppercase tracking-[0.24em] text-ink/60">
            {t("View project")}
          </span>
          <span className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition group-hover:bg-clay group-hover:border-clay group-hover:text-ivory">
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function PlaceholderImage({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(45deg,#F2ECE0_0_12px,#EDE5D3_12px_24px)] text-ink/50">
      <span className="text-[0.55rem] uppercase tracking-[0.32em] opacity-70">
        Photo placeholder
      </span>
      <span className="font-serif italic text-lg text-ink/70 px-6 text-center">{label}</span>
      <span className="text-[0.55rem] uppercase tracking-[0.28em] opacity-50">
        Drop your image here
      </span>
    </div>
  );
}
