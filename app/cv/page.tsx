import Link from "next/link";
import type { Metadata } from "next";
import { CV_DATA } from "./data";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "CV | Positd.com",
  description: "Curriculum vitae for Craig Williams.",
};

export default function CvPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 px-6 py-12 print:bg-white print:text-black print:p-0">
      <div className="mx-auto max-w-4xl space-y-10">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-neutral-800 pb-8 print:border-neutral-300">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-neutral-400 print:text-neutral-600">
              Curriculum Vitae
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">{CV_DATA.name}</h1>
            <p className="text-neutral-300 print:text-neutral-800">
              {CV_DATA.headline} · {CV_DATA.location}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm text-neutral-400 print:text-neutral-700">
              <span>{CV_DATA.contact.phone}</span>
              <a href={`mailto:${CV_DATA.contact.email}`} className="hover:text-neutral-100 underline-offset-4 hover:underline">
                {CV_DATA.contact.email}
              </a>
              <a
                href={CV_DATA.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-100 underline-offset-4 hover:underline"
              >
                {CV_DATA.contact.linkedinLabel}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 print:hidden">
            <PrintButton />
            <Link
              href="/"
              className="rounded-lg border border-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:border-neutral-600 transition"
            >
              Home
            </Link>
          </div>
        </header>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 print:text-neutral-600">
            Summary
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-neutral-300 print:text-neutral-800">
            {CV_DATA.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-neutral-800 py-6 print:border-neutral-300">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 print:text-neutral-600">
              Top Skills
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {CV_DATA.topSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-neutral-800 bg-neutral-900 px-3 py-1 text-sm text-neutral-200 print:border-neutral-300 print:bg-transparent print:text-black"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 print:text-neutral-600">
              Certifications
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {CV_DATA.certifications.map((cert) => (
                <span
                  key={cert}
                  className="rounded-md border border-neutral-800 bg-neutral-900 px-3 py-1 text-sm text-neutral-200 print:border-neutral-300 print:bg-transparent print:text-black"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 print:text-neutral-600">
            Experience
          </h2>
          <div className="space-y-8">
            {CV_DATA.experience.map((item) => (
              <article key={`${item.organization}-${item.period}`} className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-medium text-neutral-100 print:text-black">{item.role}</h3>
                    <p className="text-sm text-neutral-400 print:text-neutral-700">
                      {item.organization} · {item.location}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 print:text-neutral-600">
                    {item.period}
                  </span>
                </div>
                {item.summary.map((line) => (
                  <p key={line} className="text-sm leading-relaxed text-neutral-300 print:text-neutral-800">
                    {line}
                  </p>
                ))}
                {item.bullets && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-neutral-300 print:text-neutral-800">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {item.note && (
                  <p className="text-xs italic text-neutral-500 print:text-neutral-600">{item.note}</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4 border-t border-neutral-800 pt-8 print:border-neutral-300">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 print:text-neutral-600">
            Board &amp; Civic Leadership
          </h2>
          <div className="space-y-5">
            {CV_DATA.leadership.map((item) => (
              <div key={`${item.organization}-${item.period}`} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-base font-medium text-neutral-100 print:text-black">{item.role}</h3>
                    <p className="text-sm text-neutral-400 print:text-neutral-700">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 print:text-neutral-600">
                    {item.period}
                  </span>
                </div>
                {item.highlights && (
                  <ul className="list-disc pl-5 text-sm text-neutral-300 print:text-neutral-800">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 border-t border-neutral-800 pt-8 print:border-neutral-300">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 print:text-neutral-600">
            Education
          </h2>
          {CV_DATA.education.map((edu) => (
            <div key={edu.institution} className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-base font-medium text-neutral-100 print:text-black">{edu.institution}</span>
              <span className="text-xs font-mono text-neutral-400 print:text-neutral-600">{edu.period}</span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}