import { FEATURED_PROJECTS, type PhotoKind } from "@/data/featured-gallery";

// Photos are grouped by project slug in featured-gallery.ts.
export type ProjectStatus =
  | "In Progress"
  | "Nearing Completion"
  | "Completed"
  | "Sold";

export type GalleryImage = {
  /** CDN URL of the real photo. Leave `null` to render a placeholder. */
  src: string | null;
  /** Short label shown on placeholders + used as alt text. */
  label: string;
  alt?: string;
  kind?: PhotoKind;
};

export type CurrentProject = {
  slug: string;
  name: string;
  location?: string;
  type: string;
  status?: ProjectStatus;
  coverPhotoId?: string;
  /** 1-line teaser shown on the card. */
  summary: string;
  /** 2–3 sentence description shown on both card + detail. */
  description: string;
  /** Longer description shown only on the detail page. */
  longDescription?: string;
  facts: {
    location?: string;
    plotSize?: string;
    buildSize?: string;
    bedrooms?: string;
    bathrooms?: string;
    status?: string;
  };
  /** First image is used as the card cover. */
  gallery: GalleryImage[];
};

export function getProjectCover(project: CurrentProject): (GalleryImage & { largeSrc?: string }) | undefined {
  const photos = FEATURED_PROJECTS.find(({ slug }) => slug === project.slug)?.photos;
  const photo = photos?.find(({ id }) => id === project.coverPhotoId) ?? photos?.[0];
  return photo
    ? { src: photo.small ?? photo.large, largeSrc: photo.large, label: photo.caption, alt: photo.alt, kind: photo.kind }
    : project.gallery[0];
}

function collectedPhotos(slug: string): GalleryImage[] {
  return (FEATURED_PROJECTS.find((item) => item.slug === slug)?.photos ?? []).map(
    ({ large, caption, kind, alt }) => ({ src: large, label: caption, kind, alt }),
  );
}

export const PROJECTS: CurrentProject[] = [
  {
    slug: "la-roca-de-san-diego",
    name: "La Roca de San Diego",
    location: "Sotogrande, Costa del Sol, Spain",
    type: "Luxury villa — new-build construction",
    status: "Nearing Completion",
    summary:
      "A private new-build villa in Sotogrande, blending contemporary architecture with the natural stone character of its setting.",
    description:
      "Set within the discreet enclaves of Sotogrande, La Roca de San Diego is a bespoke new-build villa executed to the highest standard of craftsmanship. Clean architectural lines, refined natural materials and considered spatial planning respond to the site's mature landscape and coastal light.",
    longDescription:
      "The residence is currently in its final stages of finishing — interior joinery, stone work and outdoor living areas are being completed under close on-site supervision by the RK Topcraft team. Every detail, from the façade stonework to the millwork and pool terraces, has been designed and delivered end-to-end to match the expectations of an international owner.",
    facts: {
      location: "Sotogrande, Cádiz",
      plotSize: "1,000 m²",
      buildSize: "437 m² interior",
      bedrooms: "4",
      bathrooms: "5",
      status: "Nearing Completion",
    },
    gallery: collectedPhotos("la-roca-de-san-diego"),
  },
  {
    slug: "la-paloma",
    name: "La Paloma",
    location: "Costa del Sol, Spain",
    type: "Residential development — 10-house project",
    status: "In Progress",
    summary:
      "A Swiss-backed investment: ten contemporary sea-view villas in Urb. La Paloma, Manilva — between Estepona and Sotogrande on the Costa del Sol.",
    description:
      "La Paloma 10 is an exclusive Swiss investment development of ten luxury villas for sale on the Costa del Sol, ideally set between Estepona and Sotogrande in the sought-after Urb. La Paloma de Manilva. Contemporary architecture, double-height ceilings, open-plan living and full-height glazing frame panoramic sea views, while the location places top golf courses, marinas, international schools and beaches just minutes away.",
    longDescription:
      "Each of the ten villas is fully customisable — 3 to 6 bedrooms, 3 to 6 bathrooms, plots of approximately 800–867 m² and built areas from 400 to 700 m², with an optional basement of up to 200 m². Set in a consolidated, low-traffic neighbourhood, the development combines privacy, security and Mediterranean lifestyle in equal measure. Prices start from €1,400,000 and range up to €1,800,000 depending on plot size, quality of sea views and the built area tailored to each client. The showhouse on plot 138 is currently under construction and will be ready by the end of 2026. Once built, these villas will appreciate in value and further customisation will no longer be possible — a rare opportunity in modern Costa del Sol real estate. Construction is supervised end-to-end by the RK Topcraft team.",
    facts: {
      location: "Urb. La Paloma, Manilva — Málaga, Spain",
      plotSize: "800–867 m² (approx.)",
      buildSize: "400–700 m² built · optional basement up to 200 m²",
      bedrooms: "3–6 (customisable)",
      bathrooms: "3–6 (customisable)",
      status: "In Progress · from €1,400,000",
    },
    gallery: collectedPhotos("la-paloma"),
  },
  {
    slug: "valle-romano",
    name: "Valle Romano",
    location: "Valle Romano",
    type: "New-build villa",
    summary: "Moving into steel reinforcement and concrete foundations.",
    description:
      "The architectural renders show a contemporary hillside villa with broad glazing, deep terraces framed in warm timber tones, stone accents, and a private pool. Inside, the design opens the kitchen, dining and living areas toward the terrace, with a quiet palette and light wood details. On site, work has moved from ground preparation into steel reinforcement and concrete foundations.",
    facts: { location: "Valle Romano", status: "Steel reinforcement and concrete foundations" },
    gallery: collectedPhotos("valle-romano"),
  },
  {
    slug: "villa-aileens",
    name: "Villa Aileens",
    type: "Villa construction",
    summary: "Early-stage construction, with excavation and site preparation under way.",
    description:
      "Villa Aileens is in the first stages of construction. Work so far includes excavation and setting out the site.",
    facts: { status: "Early-stage excavation and site preparation" },
    gallery: collectedPhotos("villa-aileens"),
  },
  {
    slug: "estepona-apartment",
    coverPhotoId: "estepona-kitchen",
    name: "Estepona Apartment",
    location: "Estepona",
    type: "Apartment renovation",
    summary: "Renovation progress inside the apartment and on its covered terrace.",
    description:
      "Renovation work included interior strip-out, wall preparation and terrace work.",
    facts: { location: "Estepona" },
    gallery: collectedPhotos("estepona-apartment"),
  },
];

export function getProjectBySlug(slug: string): CurrentProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
