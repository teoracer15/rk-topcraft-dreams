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
      "RK Topcraft is completing the interior joinery, the stone façade and the terraces around the pool.",
    facts: {
      location: "Sotogrande, Cádiz",
      plotSize: "1,000 m²",
      buildSize: "437 m² built",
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
      "Ten contemporary villas on the hillside at La Paloma, Manilva.",
    description:
      "Sliding glass doors open the living room to a shaded dining terrace. From the table, you can see across the pool to the Mediterranean.",
    longDescription:
      "The villas sit between Estepona and Sotogrande. Depending on the layout, each has three to six bedrooms and three to six bathrooms.",
    facts: {
      location: "Urb. La Paloma, Manilva — Málaga, Spain",
      plotSize: "800–867 m² (approx.)",
      buildSize: "400–700 m² built · optional basement up to 200 m²",
      bedrooms: "3–6 (customisable)",
      bathrooms: "3–6 (customisable)",
      status: "In Progress",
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
