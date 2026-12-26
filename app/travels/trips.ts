export type TripPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export type Trip = {
  slug: string;
  title: string;
  year: number;
  dates: string;
  summary: string;
  active: boolean;
  cover?: string;
  photos: TripPhoto[];
};

// Keep `active: false` on all trips until Cloudflare R2 / photo sets are uploaded.
export const TRIPS: Trip[] = [
  {
    slug: "yukon-2025",
    title: "Yukon 2025",
    year: 2025,
    dates: "2025",
    summary: "Northern routes, wide horizons, and field notes. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "greece-2025",
    title: "Greece 2025",
    year: 2025,
    dates: "2025",
    summary: "Coastlines, islands, and light studies. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "austria-2025",
    title: "Austria 2025",
    year: 2025,
    dates: "2025",
    summary: "Alpine passes, towns, and trip frames. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "spain-morocco-2024",
    title: "Spain & Morocco 2024",
    year: 2024,
    dates: "2024",
    summary: "Cross-strait architecture, markets, and travel logs. Gallery upload pending.",
    active: false,
    photos: [],
  },
];