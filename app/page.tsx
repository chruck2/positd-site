// app/page.tsx
type Pillar = {
  title: string;
  summary: string;
};

type SubdomainLink = {
  name: string;
  host: string;
  summary: string;
  tag: string;
  imageUrl: string;
  imageAlt: string;
};

const PILLARS: Pillar[] = [
  {
    title: "Cybersecurity & Security Operations",
    summary:
      "24/7 SOC operating models, incident response, vulnerability management, and NERC-CIP / NIST governance built for regulated environments.",
  },
  {
    title: "Application Development & Internal Tooling",
    summary:
      "Pragmatic web apps, dashboards, and automation workflows using TypeScript, Next.js, and Postgres/Supabase to eliminate manual toil.",
  },
  {
    title: "Resilience & Hybrid Infrastructure",
    summary:
      "Disaster recovery simulations, VMware/AWS architecture, enterprise database reliability, and business continuity planning.",
  },
  {
    title: "Vendor & Portfolio Advisory",
    summary:
      "Practical evaluation and oversight of MSSPs, SIEM/EDR/IAM platforms, and cross-functional technology programs.",
  },
  {
    title: "Predictive Ops & Analytics",
    summary:
      "Capacity modeling and operational telemetry designed to catch resource bottlenecks early and cut recurring ticket drag.",
  },
];

const SUBDOMAINS: SubdomainLink[] = [
  {
    name: "NHL GM Dashboard",
    host: "nhl.positd.com",
    summary: "Interactive roster, cap-modeling, and front-office data sandbox.",
    tag: "Live Subdomain",
    imageUrl:
      "https://images.unsplash.com/photo-1515703407324-5f753afd8be8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Hockey rink ice surface and boards",
  },
];

const PERSONAL_INTERESTS = [
  {
    label: "Hockey Systems & Analytics",
    detail: "Following roster construction, cap dynamics, and front-office decision modeling.",
  },
  {
    label: "Probabilistic Pattern Research",
    detail: "Testing odds-weighted market frameworks and free-data pipelines in spare cycles.",
  },
  {
    label: "Woodworking & Craft",
    detail: "Milling, finishing, and building physical pieces away from screens.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-5xl px-6 py-16 space-y-20">
        {/* Header / Nav */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <span className="text-sm font-semibold tracking-wider uppercase text-neutral-200">
            positd.com
          </span>
          <nav className="flex flex-wrap gap-6 text-sm text-neutral-400">
            <a href="#capabilities" className="hover:text-neutral-100 transition">
              Capabilities
            </a>
            <a href="#about" className="hover:text-neutral-100 transition">
              About
            </a>
            <a href="#labs" className="hover:text-neutral-100 transition">
              Subdomains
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
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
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
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
                alt="Server infrastructure racks in a data center"
                className="h-64 w-full object-cover opacity-85"
              />
            </div>
          </div>
        </section>

        {/* Capabilities Pillars */}
        <section id="capabilities" className="space-y-6">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
            Core Capabilities
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-6 space-y-2"
              >
                <h3 className="font-medium text-base text-white">{pillar.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{pillar.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-neutral-800 pt-12 space-y-6">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
              About
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed">
              Posit Data is the consulting practice of Craig Williams—focused on helping teams
              stabilize critical infrastructure, sharpen security operations, and ship focused
              internal software without unnecessary ceremony.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {PERSONAL_INTERESTS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-neutral-800 bg-neutral-900/30 p-5 space-y-1.5"
              >
                <h3 className="text-sm font-medium text-white">{item.label}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Secondary Subdomains */}
        <section id="labs" className="border-t border-neutral-800 pt-12 space-y-6">
          <div className="space-y-1">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
              Secondary Subdomains &amp; Builds
            </h2>
            <p className="text-sm text-neutral-500">
              Live tools and experiments hosted on positd.com subdomains.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {SUBDOMAINS.map((item) => (
              <a
                key={item.host}
                href={`https://${item.host}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-600 transition"
              >
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className="h-40 w-full object-cover opacity-80 group-hover:opacity-95 transition"
                />
                <div className="p-5">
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
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Outside IT */}
        <section id="outside-it" className="border-t border-neutral-800 pt-12 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
            Outside IT
          </h2>
          <div className="overflow-hidden grid sm:grid-cols-12 rounded-lg border border-neutral-800 bg-neutral-900/30">
            <div className="sm:col-span-4">
              <img
                src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80"
                alt="Woodworking workshop tools and timber"
                className="h-48 sm:h-full w-full object-cover opacity-85"
              />
            </div>
            <div className="sm:col-span-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6">
              <div className="space-y-1 max-w-xl">
                <h3 className="font-medium text-white">Slab Theory Studio</h3>
                <p className="text-sm text-neutral-400">
                  Milwaukee-based woodworking and resin studio focused on one-of-one Wisconsin
                  slabs, custom furniture commissions, and handcrafted pieces.
                </p>
              </div>
              <a
                href="https://slabtheorystudio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-md border border-neutral-700 px-4 py-2 text-sm text-neutral-200 hover:border-neutral-500 transition"
              >
                Visit slabtheorystudio.com
              </a>
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer
          id="contact"
          className="border-t border-neutral-800 pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-neutral-500"
        >
          <p>
            Available for fractional advisory, security/resilience assessments, and targeted
            application builds.
          </p>
          <a
            href="mailto:craig@positd.com"
            className="text-neutral-200 hover:underline underline-offset-4"
          >
            craig@positd.com
          </a>
        </footer>
      </div>
    </main>
  );
}
