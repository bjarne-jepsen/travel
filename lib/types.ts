export type Budget = "Free" | "€" | "€€" | "€€€" | "€€€€";

export type PlaceCategory =
  | "Landmark"
  | "Food"
  | "Bars"
  | "Culture"
  | "View"
  | "Nature"
  | "Shopping"
  | "Nightlife"
  | "Experience"
  | "Day trip";

export type AreaId =
  | "ribeira-se"
  | "baixa-bolhao"
  | "cedofeita-miguel-bombarda"
  | "bonfim"
  | "boavista-serralves"
  | "foz-atlantic"
  | "gaia"
  | "matosinhos-leca"
  | "day-trips";

export interface PlaceReference {
  role: "Independent judgment" | "Institutional context";
  label: string;
  detail: string;
  url: string;
}

export interface Place {
  slug: string;
  name: string;
  category: PlaceCategory;
  summary: string;
  neighborhood: string;
  areaId: AreaId;
  address: string;
  coordinates: { lat: number; lng: number };
  why: string;
  bestTime: string;
  duration: string;
  price: Budget;
  reservation: string;
  accessibility: string;
  officialUrl: string;
  source: string;
  references?: PlaceReference[];
  tags: string[];
  directionsUrl: string;
  verified: string;
  rating?: number;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageCredit?: string;
  imageCreditUrl?: string;
  imageLicense?: string;
  imageLicenseUrl?: string;
  imageEditorial?: boolean;
  caution?: string;
  featured?: boolean;
}

export interface Neighborhood {
  slug: Exclude<AreaId, "day-trips">;
  name: string;
  kicker: string;
  character: string;
  idealFor: string;
  walking: string;
  transport: string;
  bestTime: string;
  accent: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  imageCreditUrl: string;
  imageLicense: string;
  imageLicenseUrl: string;
}

export interface Guide {
  slug: string;
  title: string;
  eyebrow: string;
  duration: string;
  summary: string;
  placeSlugs: string[];
  note: string;
}
