export interface StudioLocation {
  lat: number;
  lng: number;
}

export interface Studio {
  id: string;
  name: string;
  district: string;
  cover: string;
  photos: string[];
  description: string;
  address: string;
  phone: string;
  price: number;
  hours: string;
  location?: StudioLocation;
}

export type StudioIconName =
  | "search"
  | "pin"
  | "chevron"
  | "arrow"
  | "corner"
  | "share"
  | "menu"
  | "close"
  | "note"
  | "clock"
  | "downArrow"
  | "tag"
  | "map";

export interface FeatureCardItem {
  id: string;
  icon: Extract<StudioIconName, "search" | "map" | "corner">;
  label: string;
  title: string;
  description: string;
  href: string;
  surfaceClass: string;
}

export interface HowItWorksStepItem {
  stepNumber: string;
  icon: Extract<StudioIconName, "search" | "tag" | "pin" | "corner">;
  title: string;
  description: string;
}
