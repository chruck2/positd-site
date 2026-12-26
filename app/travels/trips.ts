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
    slug: "wy-co-greys-torrey-peak-2026",
    title: "WY & CO Grey's/Torrey Peak 2026",
    year: 2026,
    dates: "2026",
    summary: "High-altitude routes and alpine summits in Wyoming and Colorado. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "yukon-2025",
    title: "Bonnet Plume River, Yukon 2025",
    year: 2025,
    dates: "2025",
    summary: "Remote Yukon river expedition, portages, and field notes. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "greece-albania-2025",
    title: "Greece & Albania 2025",
    year: 2025,
    dates: "2025",
    summary: "Coastlines, islands, mountain crossings, and light studies. Gallery upload pending.",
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
    slug: "mount-baker-2025",
    title: "Mount Baker 2025",
    year: 2025,
    dates: "2025",
    summary: "Glacial approaches, ridges, and Pacific Northwest notes. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "dc-2025",
    title: "DC 2025",
    year: 2025,
    dates: "2025",
    summary: "Monuments, museums, and city walks. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "jamaica-2025",
    title: "Jamaica 2025",
    year: 2025,
    dates: "2025",
    summary: "Coastal frames, interior hills, and field notes. Gallery upload pending.",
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
  {
    slug: "spanish-river-on-2024",
    title: "Spanish River ON 2024",
    year: 2024,
    dates: "2024",
    summary: "Ontario paddle corridor, rapids, and backcountry camp logs. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "maine-2024",
    title: "Maine 2024",
    year: 2024,
    dates: "2024",
    summary: "Granite headlands, harbors, and New England routes. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "missinaibi-river-2023",
    title: "Missinaibi River 2023",
    year: 2023,
    dates: "2023",
    summary: "Boreal river expedition, portages, and camp frames. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "yellowstone-2023",
    title: "Yellowstone 2023",
    year: 2023,
    dates: "2023",
    summary: "Geothermal basins, valleys, and wildlife observations. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "mount-rushmore-2021",
    title: "Mount Rushmore 2021",
    year: 2021,
    dates: "2021",
    summary: "Black Hills overlooks and road-trip stops. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "allanwater-river-on-2019",
    title: "Allanwater River ON 2019",
    year: 2019,
    dates: "2019",
    summary: "Northern Ontario canoe route and wilderness logs. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "rome-2019",
    title: "Rome 2019",
    year: 2019,
    dates: "2019",
    summary: "Historic ruins, piazzas, and street frames. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "barcelona-2019",
    title: "Barcelona 2019",
    year: 2019,
    dates: "2019",
    summary: "Neighborhoods, architecture, and Mediterranean light. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "san-francisco-2018",
    title: "San Francisco 2018",
    year: 2018,
    dates: "2018",
    summary: "Bay fog, hills, and coastal overlooks. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "allanwater-river-on-2018",
    title: "Allanwater River ON 2018",
    year: 2018,
    dates: "2018",
    summary: "Earlier Allanwater River expedition notes and frames. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "san-francisco-2017",
    title: "San Francisco 2017",
    year: 2017,
    dates: "2017",
    summary: "First-archive city frames and transit stops. Gallery upload pending.",
    active: false,
    photos: [],
  },
  {
    slug: "nyc-2016",
    title: "NYC 2016",
    year: 2016,
    dates: "2016",
    summary: "Borough walks, skylines, and archive snapshots. Gallery upload pending.",
    active: false,
    photos: [],
  },
];