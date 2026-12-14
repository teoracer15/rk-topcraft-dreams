import est1 from "@/assets/estepona/estepona-1.jpg.asset.json";
import est2 from "@/assets/estepona/estepona-2.jpg.asset.json";
import est3 from "@/assets/estepona/estepona-3.jpg.asset.json";
import est4 from "@/assets/estepona/estepona-4.jpg.asset.json";
import est5 from "@/assets/estepona/estepona-5.jpg.asset.json";
import est6 from "@/assets/estepona/estepona-6.jpg.asset.json";
/**
 * Featured gallery on the home page (#projects).
 * Each photo has a large and an 800px variant under src/assets/gallery/.
 * `kind` is shown next to every image: never label a render as built work.
 */
import r097L from "@/assets/gallery/r097.jpg.asset.json";
import r097S from "@/assets/gallery/r097-800.jpg.asset.json";
import r149L from "@/assets/gallery/r149.jpg.asset.json";
import r149S from "@/assets/gallery/r149-800.jpg.asset.json";
import r027L from "@/assets/gallery/r027.jpg.asset.json";
import r027S from "@/assets/gallery/r027-800.jpg.asset.json";
import r079L from "@/assets/gallery/r079.jpg.asset.json";
import r079S from "@/assets/gallery/r079-800.jpg.asset.json";
import r297L from "@/assets/gallery/r297.jpg.asset.json";
import r297S from "@/assets/gallery/r297-800.jpg.asset.json";
import r062L from "@/assets/gallery/r062.jpg.asset.json";
import r062S from "@/assets/gallery/r062-800.jpg.asset.json";
import r085L from "@/assets/gallery/r085.jpg.asset.json";
import r085S from "@/assets/gallery/r085-800.jpg.asset.json";
import r033L from "@/assets/gallery/r033.jpg.asset.json";
import r033S from "@/assets/gallery/r033-800.jpg.asset.json";
import r330L from "@/assets/gallery/r330.jpg.asset.json";
import r330S from "@/assets/gallery/r330-800.jpg.asset.json";
import r243L from "@/assets/gallery/r243.jpg.asset.json";
import r243S from "@/assets/gallery/r243-800.jpg.asset.json";
import r019L from "@/assets/gallery/r019.jpg.asset.json";
import r019S from "@/assets/gallery/r019-800.jpg.asset.json";
import r020L from "@/assets/gallery/r020.jpg.asset.json";
import r020S from "@/assets/gallery/r020-800.jpg.asset.json";
import r011L from "@/assets/gallery/r011.jpg.asset.json";
import r011S from "@/assets/gallery/r011-800.jpg.asset.json";
import n095L from "@/assets/gallery/n095.jpg.asset.json";
import n095S from "@/assets/gallery/n095-800.jpg.asset.json";
import n090L from "@/assets/gallery/n090.jpg.asset.json";
import n090S from "@/assets/gallery/n090-800.jpg.asset.json";
import n101L from "@/assets/gallery/n101.jpg.asset.json";
import n101S from "@/assets/gallery/n101-800.jpg.asset.json";
import n034L from "@/assets/gallery/n034.jpg.asset.json";
import n034S from "@/assets/gallery/n034-800.jpg.asset.json";
import n043L from "@/assets/gallery/n043.jpg.asset.json";
import n043S from "@/assets/gallery/n043-800.jpg.asset.json";
import n026L from "@/assets/gallery/n026.jpg.asset.json";
import n026S from "@/assets/gallery/n026-800.jpg.asset.json";
import img4133L from "@/assets/gallery/img_4133.jpg.asset.json";
import img4133S from "@/assets/gallery/img_4133-800.jpg.asset.json";
import img4166L from "@/assets/gallery/img_4166.jpg.asset.json";
import img4166S from "@/assets/gallery/img_4166-800.jpg.asset.json";
import img4164L from "@/assets/gallery/img_4164.jpg.asset.json";
import img4164S from "@/assets/gallery/img_4164-800.jpg.asset.json";
import n007L from "@/assets/gallery/n007.jpg.asset.json";
import n007S from "@/assets/gallery/n007-800.jpg.asset.json";
import n003L from "@/assets/gallery/n003.jpg.asset.json";
import n003S from "@/assets/gallery/n003-800.jpg.asset.json";

export type PhotoKind = "Site photograph" | "Construction progress" | "Architectural render";

export type FeaturedPhoto = {
  id: string;
  kind: PhotoKind;
  caption: string;
  alt: string;
  large: string;
  small?: string;
  width?: number;
  height?: number;
};

export type FeaturedProject = {
  slug: string;
  name: string;
  /** First photo is the cover. */
  photos: FeaturedPhoto[];
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "la-roca-de-san-diego",
    name: "La Roca",
    photos: [
      { id: "r097", kind: "Site photograph", caption: "Villa seen from the hillside below", alt: "La Roca villa with stone façade and palms seen from the hillside below", large: r097L.url, small: r097S.url, width: 1600, height: 1200 },
      { id: "r149", kind: "Site photograph", caption: "Stone terrace with sea view", alt: "Travertine-clad terrace at La Roca looking out to the sea", large: r149L.url, small: r149S.url, width: 1200, height: 675 },
      { id: "r027", kind: "Site photograph", caption: "Terrace, stone walls and palms", alt: "Stone-clad terrace walls and palm trees at La Roca in bright sun", large: r027L.url, small: r027S.url, width: 1600, height: 1200 },
      { id: "r079", kind: "Construction progress", caption: "Glazing panel lifted into place", alt: "Large glass panel being lifted by a vacuum lifter at La Roca", large: r079L.url, small: r079S.url, width: 1080, height: 608 },
      { id: "r297", kind: "Construction progress", caption: "Concrete pump boom over the coastal site", alt: "Concrete pump boom reaching over the La Roca site with the sea behind", large: r297L.url, small: r297S.url, width: 1600, height: 900 },
      { id: "r062", kind: "Construction progress", caption: "Glazing openings under construction", alt: "Unfinished interior at La Roca with stone columns and open glazing bays", large: r062L.url, small: r062S.url, width: 1200, height: 675 },
      { id: "r085", kind: "Construction progress", caption: "Structure overview from above", alt: "La Roca concrete structure with formwork seen from above, coast in the distance", large: r085L.url, small: r085S.url, width: 1200, height: 675 },
      { id: "r033", kind: "Construction progress", caption: "Site overview with tower crane", alt: "La Roca site on the hillside with a tower crane and the sea beyond", large: r033L.url, small: r033S.url, width: 1200, height: 675 },
      { id: "r330", kind: "Construction progress", caption: "Slab reinforcement", alt: "Worker tying steel reinforcement on a slab at La Roca", large: r330L.url, small: r330S.url, width: 1600, height: 900 },
      { id: "r243", kind: "Construction progress", caption: "Wall formwork", alt: "Timber and steel wall formwork being set up at La Roca", large: r243L.url, small: r243S.url, width: 1600, height: 900 },
      { id: "r019", kind: "Architectural render", caption: "Pool at dusk", alt: "Architectural render of the La Roca villa and illuminated pool at dusk", large: r019L.url, small: r019S.url, width: 1537, height: 1023 },
      { id: "r020", kind: "Architectural render", caption: "Villa at sunset", alt: "Architectural render of the La Roca villa above the sea at sunset", large: r020L.url, small: r020S.url, width: 1600, height: 896 },
      { id: "r011", kind: "Architectural render", caption: "Seaside bedroom", alt: "Architectural render of a La Roca bedroom with full-height glazing facing the sea", large: r011L.url, small: r011S.url, width: 1448, height: 1086 },
    ],
  },
  {
    slug: "la-paloma",
    name: "La Paloma 10",
    photos: [
      { id: "n095", kind: "Architectural render", caption: "Villa and pool", alt: "Architectural render of a La Paloma 10 villa with pool and garden", large: n095L.url, small: n095S.url, width: 1600, height: 900 },
      { id: "n090", kind: "Architectural render", caption: "Covered dining terrace", alt: "Architectural render of a covered dining terrace at La Paloma 10", large: n090L.url, small: n090S.url, width: 1600, height: 900 },
      { id: "n101", kind: "Architectural render", caption: "Villa, garden and pool", alt: "Architectural render of a La Paloma 10 villa seen across the garden and pool", large: n101L.url, small: n101S.url, width: 1600, height: 900 },
      { id: "n034", kind: "Construction progress", caption: "Slab concrete pour", alt: "Crew pouring and levelling a concrete slab at La Paloma 10", large: n034L.url, small: n034S.url, width: 1800, height: 1350 },
      { id: "n043", kind: "Construction progress", caption: "Reinforcement and formwork", alt: "Steel reinforcement and formwork on site at La Paloma 10", large: n043L.url, small: n043S.url, width: 1800, height: 1350 },
      { id: "n026", kind: "Construction progress", caption: "Poured slab with column starter bars", alt: "Poured concrete slab with column starter bars at La Paloma 10", large: n026L.url, small: n026S.url, width: 1800, height: 1350 },
    ],
  },
  {
    slug: "valle-romano",
    name: "Valle Romano",
    photos: [
      { id: "img_4133", kind: "Construction progress", caption: "Foundation reinforcement in formwork", alt: "Steel reinforcement laid inside yellow formwork at Valle Romano", large: img4133L.url, small: img4133S.url, width: 1800, height: 1350 },
      { id: "img_4166", kind: "Construction progress", caption: "Reinforcement detail", alt: "Close view of reinforcement bars along the formwork edge at Valle Romano", large: img4166L.url, small: img4166S.url, width: 1350, height: 1800 },
      { id: "img_4164", kind: "Construction progress", caption: "Crew working on the foundation", alt: "Workers at the excavated foundation at Valle Romano", large: img4164L.url, small: img4164S.url, width: 1800, height: 1350 },
      { id: "n007", kind: "Construction progress", caption: "Earlier groundworks (date unspecified)", alt: "Excavated plot with blinding layer during earlier groundworks at Valle Romano", large: n007L.url, small: n007S.url, width: 1800, height: 1350 },
    ],
  },
  {
    slug: "villa-aileens",
    name: "Villa Aileens",
    photos: [
      { id: "n003", kind: "Construction progress", caption: "Earthworks", alt: "Excavator carrying out earthworks on the Villa Aileens plot", large: n003L.url, small: n003S.url, width: 1800, height: 1350 },
    ],
  },
  {
    slug: "estepona-apartment",
    name: "Estepona Apartment",
    photos: [
      { id: "est4", kind: "Construction progress", caption: "Covered terrace", alt: "View along the covered terrace with construction materials stacked by the wall", large: est4.url },
      { id: "est6", kind: "Construction progress", caption: "Interior beside the balcony", alt: "Apartment room with exposed floor and removed window frames stacked beside the balcony", large: est6.url },
      { id: "est1", kind: "Construction progress", caption: "Exposed brickwork", alt: "Unfinished room with exposed brickwork, a ladder and tools", large: est1.url },
      { id: "est2", kind: "Construction progress", caption: "Interior strip-out", alt: "Room with a stripped floor and rubble bags beside the terrace opening", large: est2.url },
      { id: "est5", kind: "Construction progress", caption: "Wall and floor preparation", alt: "Small room with unfinished walls and an exposed floor", large: est5.url },
      { id: "est3", kind: "Construction progress", caption: "Terrace detail", alt: "Side angle of the terrace with retractable awnings and stored materials", large: est3.url },
    ],
  },
];
