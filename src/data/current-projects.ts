import { FEATURED_PROJECTS, type PhotoKind } from "@/data/featured-gallery";
/**
 * Current Projects data source.
 *
 * ─────────────────────────────────────────────────────────────────
 *  HOW TO ADD / EDIT PROJECTS
 * ─────────────────────────────────────────────────────────────────
 *  1. Duplicate an entry in the PROJECTS array below.
 *  2. Give it a unique `slug` (used in the URL: /projects/<slug>).
 *  3. Upload photos via lovable-assets under
 *       src/assets/projects/<project-slug>/
 *     then import their .asset.json files at the top of this file
 *     and reference `.url` on each gallery entry.
 */

// La Roca de San Diego — photos from Google Drive
import viewVillaNight from "@/assets/projects/la-roca/view-villa-night.jpg.asset.json";
import viewVillaDay from "@/assets/projects/la-roca/view-villa-day.jpg.asset.json";
import outsideViewPoolPlants from "@/assets/projects/la-roca/outside-view-pool-plants.jpg.asset.json";
import viewPoolVillaNight from "@/assets/projects/la-roca/view-pool-villa-night.jpg.asset.json";
import terracePalmsView from "@/assets/projects/la-roca/terrace-palms-view.jpg.asset.json";
import plantsViewFromTerrace from "@/assets/projects/la-roca/plants-view-from-terrace.jpg.asset.json";
import outsideStairsEntrance from "@/assets/projects/la-roca/outside-stairs-entrance.jpg.asset.json";
import stairWalkDown from "@/assets/projects/la-roca/stair-walk-down-outside-entrance.jpg.asset.json";
import topStairs from "@/assets/projects/la-roca/top-stairs.jpg.asset.json";
import mainStairsInside from "@/assets/projects/la-roca/main-stairs-inside.jpg.asset.json";
import livingRoom from "@/assets/projects/la-roca/living-room.jpg.asset.json";
import kitchenCloseUp from "@/assets/projects/la-roca/kitchen-close-up.jpg.asset.json";
import hallwayMaster from "@/assets/projects/la-roca/hallway-master.jpg.asset.json";
import masterView from "@/assets/projects/la-roca/master-view.jpg.asset.json";
import masterBedViewTerrace from "@/assets/projects/la-roca/master-bed-view-terrace.jpg.asset.json";
import bedroom1 from "@/assets/projects/la-roca/bedroom-1.jpg.asset.json";
import bed2 from "@/assets/projects/la-roca/bed-2.jpg.asset.json";
import bathroom from "@/assets/projects/la-roca/bathroom.jpg.asset.json";
import basement from "@/assets/projects/la-roca/basement.jpg.asset.json";
import basementV1 from "@/assets/projects/la-roca/basement-v1.jpg.asset.json";
import basementV2 from "@/assets/projects/la-roca/basement-v2.jpg.asset.json";
import garage from "@/assets/projects/la-roca/garage.jpg.asset.json";
import extra1 from "@/assets/projects/la-roca/extra-1.jpg.asset.json";
import extra2 from "@/assets/projects/la-roca/extra-2.jpg.asset.json";

// La Paloma — photos from Google Drive
import paloma01 from "@/assets/projects/la-paloma/paloma-01.jpg.asset.json";
import paloma02 from "@/assets/projects/la-paloma/paloma-02.jpg.asset.json";
import paloma03 from "@/assets/projects/la-paloma/paloma-03.jpg.asset.json";
import paloma04 from "@/assets/projects/la-paloma/paloma-04.jpg.asset.json";
import paloma05 from "@/assets/projects/la-paloma/paloma-05.jpg.asset.json";
import paloma06 from "@/assets/projects/la-paloma/paloma-06.jpg.asset.json";
import paloma07 from "@/assets/projects/la-paloma/paloma-07.jpg.asset.json";
import paloma08 from "@/assets/projects/la-paloma/paloma-08.jpg.asset.json";
import paloma09 from "@/assets/projects/la-paloma/paloma-09.jpg.asset.json";
import paloma10 from "@/assets/projects/la-paloma/paloma-10.jpg.asset.json";
import paloma11 from "@/assets/projects/la-paloma/paloma-11.jpg.asset.json";
import paloma12 from "@/assets/projects/la-paloma/paloma-12.jpg.asset.json";
import paloma13 from "@/assets/projects/la-paloma/paloma-13.jpg.asset.json";
import paloma14 from "@/assets/projects/la-paloma/paloma-14.jpg.asset.json";
import paloma15 from "@/assets/projects/la-paloma/paloma-15.jpg.asset.json";
import paloma16 from "@/assets/projects/la-paloma/paloma-16.jpg.asset.json";
import paloma17 from "@/assets/projects/la-paloma/paloma-17.jpg.asset.json";
import paloma18 from "@/assets/projects/la-paloma/paloma-18.jpg.asset.json";
import paloma19 from "@/assets/projects/la-paloma/paloma-19.jpg.asset.json";
import paloma20 from "@/assets/projects/la-paloma/paloma-20.jpg.asset.json";
import paloma21 from "@/assets/projects/la-paloma/paloma-21.jpg.asset.json";
import paloma22 from "@/assets/projects/la-paloma/paloma-22.jpg.asset.json";
import paloma23 from "@/assets/projects/la-paloma/paloma-23.jpg.asset.json";
import paloma24 from "@/assets/projects/la-paloma/paloma-24.jpg.asset.json";
import paloma25 from "@/assets/projects/la-paloma/paloma-25.jpg.asset.json";
import paloma26 from "@/assets/projects/la-paloma/paloma-26.jpg.asset.json";
import paloma27 from "@/assets/projects/la-paloma/paloma-27.jpg.asset.json";
import paloma28 from "@/assets/projects/la-paloma/paloma-28.jpg.asset.json";
import paloma29 from "@/assets/projects/la-paloma/paloma-29.jpg.asset.json";
import paloma30 from "@/assets/projects/la-paloma/paloma-30.jpg.asset.json";
import paloma32 from "@/assets/projects/la-paloma/paloma-32.jpg.asset.json";
import paloma33 from "@/assets/projects/la-paloma/paloma-33.jpg.asset.json";
import paloma36 from "@/assets/projects/la-paloma/paloma-36.jpg.asset.json";
import paloma40 from "@/assets/projects/la-paloma/paloma-40.jpg.asset.json";
import paloma43 from "@/assets/projects/la-paloma/paloma-43.jpg.asset.json";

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
    coverPhotoId: "r019",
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
    gallery: [
      // Whole house — exteriors
      { src: viewVillaNight.url, label: "Villa exterior at night" },
      { src: viewVillaDay.url, label: "Villa exterior by day" },
      { src: outsideViewPoolPlants.url, label: "Pool & landscaped garden" },
      { src: viewPoolVillaNight.url, label: "Pool & villa at night" },
      // Entrance & stairs
      { src: outsideStairsEntrance.url, label: "Exterior entrance stairs" },
      { src: stairWalkDown.url, label: "Approach to entrance" },
      { src: topStairs.url, label: "Upper staircase" },
      { src: mainStairsInside.url, label: "Main interior staircase" },
      // Bedrooms
      { src: hallwayMaster.url, label: "Hallway to master suite" },
      { src: masterView.url, label: "Master suite — view" },
      { src: masterBedViewTerrace.url, label: "Master bedroom with terrace view" },
      { src: bedroom1.url, label: "Guest bedroom" },
      { src: bed2.url, label: "Secondary bedroom" },
      // Bathroom
      { src: bathroom.url, label: "Bathroom" },
      // Living room & kitchen
      { src: livingRoom.url, label: "Living room" },
      { src: kitchenCloseUp.url, label: "Kitchen — detail" },
      // Views & terrace
      { src: terracePalmsView.url, label: "Terrace with palm views" },
      { src: plantsViewFromTerrace.url, label: "Garden view from terrace" },
      // Lower level & extras
      { src: basement.url, label: "Lower level" },
      { src: basementV1.url, label: "Lower level — alternate view" },
      { src: basementV2.url, label: "Lower level — detail" },
      { src: garage.url, label: "Garage" },
      { src: extra1.url, label: "Additional view" },
      { src: extra2.url, label: "Additional view" },
    ],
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
    gallery: [
      { src: paloma21.url, label: "La Paloma — exterior view 01" },
      { src: paloma01.url, label: "La Paloma — exterior view 02" },
      { src: paloma02.url, label: "La Paloma — exterior view 03" },
      { src: paloma03.url, label: "La Paloma — exterior view 04" },
      { src: paloma04.url, label: "La Paloma — exterior view 05" },
      { src: paloma05.url, label: "La Paloma — exterior view 06" },
      { src: paloma06.url, label: "La Paloma — exterior view 07" },
      { src: paloma07.url, label: "La Paloma — exterior view 08" },
      { src: paloma08.url, label: "La Paloma — exterior view 09" },
      { src: paloma09.url, label: "La Paloma — exterior view 10" },
      { src: paloma10.url, label: "La Paloma — exterior view 11" },
      { src: paloma11.url, label: "La Paloma — exterior view 12" },
      { src: paloma12.url, label: "La Paloma — exterior view 13" },
      { src: paloma13.url, label: "La Paloma — exterior view 14" },
      { src: paloma14.url, label: "La Paloma — exterior view 15" },
      { src: paloma15.url, label: "La Paloma — exterior view 16" },
      { src: paloma16.url, label: "La Paloma — exterior view 17" },
      { src: paloma17.url, label: "La Paloma — exterior view 18" },
      { src: paloma18.url, label: "La Paloma — exterior view 19" },
      { src: paloma19.url, label: "La Paloma — exterior view 20" },
      { src: paloma20.url, label: "La Paloma — exterior view 21" },
      { src: paloma22.url, label: "La Paloma — exterior view 22" },
      { src: paloma23.url, label: "La Paloma — exterior view 23" },
      { src: paloma24.url, label: "La Paloma — exterior view 24" },
      { src: paloma25.url, label: "La Paloma — exterior view 25" },
      { src: paloma26.url, label: "La Paloma — exterior view 26" },
      { src: paloma27.url, label: "La Paloma — exterior view 27" },
      { src: paloma28.url, label: "La Paloma — exterior view 28" },
      { src: paloma29.url, label: "La Paloma — exterior view 29" },
      { src: paloma30.url, label: "La Paloma — exterior view 30" },
      { src: paloma32.url, label: "La Paloma — exterior view 31" },
      { src: paloma33.url, label: "La Paloma — exterior view 32" },
      { src: paloma36.url, label: "La Paloma — exterior view 33" },
      { src: paloma40.url, label: "La Paloma — exterior view 34" },
      { src: paloma43.url, label: "La Paloma — exterior view 35" },
    ],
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
