import Link from "next/link";
type SubdomainLink = {
  name: string;
  host?: string;
  summary: string;
  tag: string;
};

type OutsideItem = {
  name: string;
  href?: string;
  cta?: string;
  tag?: string;
  summary: string;
};

const TECHNOLOGY_PROJECTS: SubdomainLink[] = [
  {
    name: "Cybersecurity Intelligence",
    host: "cybersecurity.positd.com",
    summary:
      "CISA KEV and BOD 26-04 triage workspace with NVD/CNA enrichment, PURL normalization, and M&A vendor rollups.",
    tag: "Live Subdomain",
  },
  {
    name: "NHL GM Dashboard",
    host: "nhl.positd.com",
    summary: "Interactive roster, cap-modeling, and front-office data sandbox.",
    tag: "Live Subdomain",
  },
  {
    name: "Market Analysis Engine",
    host: "mae.positd.com",
    summary: "Coinbase-powered BTC and SOL scoring engine with multi-timeframe indicators and pattern heuristics.",
    tag: "Live Subdomain",
  },
];

const OUTSIDE_IT_ITEMS: OutsideItem[] = [
  {
    name: "Slab Theory Studio",
    href: "https://slabtheorystudio.com",
    cta: "Visit slabtheorystudio.com",
    summary:
      "Milwaukee-based woodworking and resin studio focused on one-of-one Wisconsin slabs, custom furniture commissions, and handcrafted pieces.",
  },
  {
    name: "Travels",
    href: "/travels",
    cta: "View trip index",
    tag: "Archive Index",
    summary: "Field notes, routes, and trip cards (galleries staged offline).",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-5xl px-6 py-16 space-y-20">
        {/* Header / Nav */}
        <header className="flex items-center justify-between border-b border-slate-800 pb-6">
          <span className="text-sm font-semibold tracking-wider uppercase text-neutral-200">
            positd.com
          </span>
          <nav className="flex gap-6 text-sm text-neutral-400">
            <a href="#capabilities" className="hover:text-neutral-100 transition">
              Capabilities
            </a>
            <a href="#projects" className="hover:text-neutral-100 transition">
              Technology Projects
            </a>
            <a href="#outside-it" className="hover:text-neutral-100 transition">
              Outside IT
            </a>
            <a href="#contact" className="hover:text-neutral-100 transition">
              Contact
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section className="space-y-5 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
            Technical Consulting &amp; Advisory
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Resilient systems, pragmatic security, and software built for real operations.
          </h1>
          <p className="text-base text-neutral-400 leading-relaxed">
            Grounded in over two decades of enterprise IT, cybersecurity operations, and
            infrastructure leadership across mission-critical utility and manufacturing
            environments.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-neutral-200 transition"
            >
              Get in touch
            </a>
            <a
              href="#capabilities"
              className="rounded-md border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-200 hover:border-neutral-500 transition"
            >
              Explore capabilities
            </a>
          </div>
        </section>

        {/* Capabilities Pillars */}
        <section id="capabilities" className="space-y-6">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
            Core Capabilities
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-6 space-y-2">
              <h3 className="font-medium text-base text-white">
                Cybersecurity &amp; Security Operations
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                24/7 SOC operating models, incident response, vulnerability management, and
                NERC-CIP / NIST governance built for regulated environments.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-6 space-y-2">
              <h3 className="font-medium text-base text-white">
                Application Development &amp; Internal Tooling
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Pragmatic web apps, dashboards, and automation workflows using TypeScript,
                Next.js, and Postgres/Supabase to eliminate manual toil.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-6 space-y-2">
              <h3 className="font-medium text-base text-white">
                Resilience &amp; Hybrid Infrastructure
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Disaster recovery simulations, VMware/AWS architecture, enterprise database
                reliability, and business continuity planning.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-6 space-y-2">
              <h3 className="font-medium text-base text-white">Vendor &amp; Portfolio Advisory</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Practical evaluation and oversight of MSSPs, SIEM/EDR/IAM platforms, and
                cross-functional technology programs.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-6 space-y-2">
              <h3 className="font-medium text-base text-white">Predictive Ops &amp; Analytics</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Capacity modeling and operational telemetry designed to catch resource bottlenecks
                early and cut recurring ticket drag.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-6 space-y-2">
              <h3 className="font-medium text-base text-white">
                Fractional Advisory &amp; Targeted Builds
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Available for fractional advisory, security/resilience assessments, and targeted
                application builds. Practical leadership across security operations, infrastructure
                automation, and focused full-stack delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Technology Projects */}
        <section id="projects" className="border-t border-slate-800 pt-12 space-y-6">
          <div className="space-y-1">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
              Technology Projects
            </h2>
            <p className="text-sm text-neutral-500">
              Subdomains, internal builds, and analytical tools in active development.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {TECHNOLOGY_PROJECTS.map((item) =>
              item.host ? (
                <a
                  key={item.name}
                  href={`https://${item.host}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-lg border border-slate-800 bg-slate-900/70 p-5 hover:border-slate-600 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-white group-hover:underline underline-offset-4">
                      {item.name}
                    </span>
                    <span className="rounded border border-neutral-700 px-2 py-0.5 text-[11px] uppercase tracking-wider text-neutral-400">
                      {item.tag}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-neutral-500">{item.host}</div>
                  <p className="mt-3 text-sm text-neutral-400">{item.summary}</p>
                </a>
              ) : (
                <div
                  key={item.name}
                  className="rounded-lg border border-slate-800 bg-slate-900/70 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-neutral-200">{item.name}</span>
                    <span className="rounded border border-slate-800 px-2 py-0.5 text-[11px] uppercase tracking-wider text-neutral-500">
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-neutral-400">{item.summary}</p>
                </div>
              )
            )}
          </div>
        </section>

        {/* Outside IT */}
        <section id="outside-it" className="border-t border-slate-800 pt-12 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
            Outside IT
          </h2>
          <div className="space-y-4">
            {OUTSIDE_IT_ITEMS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-lg border border-slate-800 bg-slate-900/70 p-6"
              >
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-medium text-white">{item.name}</h3>
                    {item.tag && (
                      <span className="rounded border border-slate-800 px-2 py-0.5 text-[11px] uppercase tracking-wider text-neutral-500">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-400">{item.summary}</p>
                </div>
                {item.href && item.cta ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-md border border-neutral-700 px-4 py-2 text-sm text-neutral-200 hover:border-neutral-500 transition"
                  >
                    {item.cta}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="shrink-0 rounded-md border border-slate-800 px-4 py-2 text-sm text-neutral-500 cursor-default"
                  >
                    Travels (Coming Soon)
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
        {/* Contact / Footer */}
        <footer id="contact" className="border-t border-slate-800 pt-10">
          <h2 className="mb-6 text-sm font-medium uppercase tracking-widest text-neutral-400">
            Contact
          </h2>
          <Link
            href="/cv"
            className="group block rounded-xl border border-slate-800 bg-slate-900/50 p-6 hover:border-slate-600 transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1.5 text-sm text-neutral-400">
                <p className="text-xs uppercase tracking-wider text-neutral-500 group-hover:text-neutral-300 transition">
                  Curriculum Vitae
                </p>
              </div>
              <div className="shrink-0 flex flex-col sm:items-end gap-1.5">
                <span className="text-sm text-neutral-200">craig@positd.com</span>
              </div>
            </div>
          </Link>
        </footer>
      </div>
    </main>
  );
}
