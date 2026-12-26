import Link from "next/link";
import { notFound } from "next/navigation";
import { TRIPS } from "../trips";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return TRIPS.map((trip) => ({ slug: trip.slug }));
}

export default async function TripGalleryPage({ params }: Props) {
  const { slug } = await params;
  const trip = TRIPS.find((item) => item.slug === slug);

  if (!trip || !trip.active) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">{trip.dates}</p>
          <h1 className="text-3xl font-semibold mt-1">{trip.title}</h1>
          <p className="text-slate-400 mt-2">{trip.summary}</p>
        </div>
        <Link
          href="/travels"
          className="text-sm rounded-lg border border-slate-700 px-4 py-2 text-slate-200 hover:border-slate-500 transition"
        >
          All Travels
        </Link>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trip.photos.map((photo) => (
          <figure key={photo.src} className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden">
            <img src={photo.src} alt={photo.alt} className="w-full h-60 object-cover" />
            {photo.caption && (
              <figcaption className="p-3 text-xs text-slate-300">{photo.caption}</figcaption>
            )}
          </figure>
        ))}
      </section>
    </main>
  );
}