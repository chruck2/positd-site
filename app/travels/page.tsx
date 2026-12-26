import Link from "next/link";
import type { Metadata } from "next";
import { TRIPS } from "./trips";

export const metadata: Metadata = {
  title: "Travels | Positd.com",
  description: "Trip cards and photo archives for Positd.com.",
};

export default function TravelsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">Field Archive</p>
          <h1 className="text-3xl font-semibold mt-1">Travels</h1>
          <p className="text-slate-400 mt-2">
            Trip cards are staged below. Individual photo galleries are held offline until uploads are ready.
          </p>
        </div>
        <Link
          href="/"
          className="text-sm rounded-lg border border-slate-700 px-4 py-2 text-slate-200 hover:border-slate-500 transition"
        >
          Back to Positd.com
        </Link>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {TRIPS.map((trip) =>
          trip.active ? (
            <Link
              key={trip.slug}
              href={`/travels/${trip.slug}`}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 hover:border-slate-600 transition space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-medium">{trip.title}</h2>
                <span className="text-xs rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 px-2.5 py-0.5">
                  Gallery Live
                </span>
              </div>
              <p className="text-sm text-slate-300">{trip.summary}</p>
            </Link>
          ) : (
            <article
              key={trip.slug}
              aria-disabled="true"
              className="rounded-xl border border-slate-800/90 bg-slate-900/30 p-6 opacity-80 space-y-2 select-none"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-medium text-slate-200">{trip.title}</h2>
                <span className="text-xs rounded-full border border-slate-700 bg-slate-900 text-slate-400 px-2.5 py-0.5">
                  Photos Pending
                </span>
              </div>
              <p className="text-sm text-slate-400">{trip.summary}</p>
              <p className="text-xs text-slate-500 pt-1">Card inactive</p>
            </article>
          )
        )}
      </section>
    </main>
  );
}