export default function HomePage() {
  const pillars = [
    {
      title: "Cybersecurity & Security Operations",
      copy: "24/7 SOC operating models, incident response, vulnerability management, and NERC-CIP / NIST governance.",
    },
    {
      title: "Application Development & Tooling",
      copy: "TypeScript, Next.js, and Postgres/Supabase apps and internal automation built to cut toil.",
    },
    {
      title: "Resilience & Hybrid Infrastructure",
      copy: "Disaster recovery simulations, VMware/AWS operations, and database reliability.",
    },
    {
      title: "Vendor & Portfolio Advisory",
      copy: "MSSP oversight, SIEM/EDR/IAM evaluation, and cross-functional program governance.",
    },
    {
      title: "Predictive Analytics & Capacity",
      copy: "Operational telemetry and forecasting to reduce outages and recurring tickets.",
    },
  ];

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-neutral-100 bg-neutral-950 min-h-screen">
      <header className="flex items-center justify-between pb-8 border-b border-neutral-800">
        <a href="#" className="font-medium tracking-tight">positd.com</a>
        <nav className="flex gap-5 text-sm text-neutral-400">
          <a href="#practice" className="hover:text-white">Practice</a>
          <a href="#subdomains" className="hover:text-white">Subdomains</a>
          <a href="#outside-it" className="hover:text-white">Outside IT</a>
          <a href="mailto:craig@positd.com" className="hover:text-white">Contact</a>
        </nav>
      </header>

      <section className="py-14 space-y-4">
        <p className="text-xs uppercase tracking-widest text-neutral-500">Technical Consulting</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Resilient infrastructure and pragmatic security for regulated operations.
        </h1>
        <p className="text-neutral-400 leading-relaxed">
          Two decades of enterprise IT, cybersecurity leadership, and systems engineering across
          utility and manufacturing environments.
        </p>
      </section>

      <section id="practice" className="py-10 border-t border-neutral-800 space-y-6">
        <h2 className="text-xs uppercase tracking-widest text-neutral-500">Advisory Pillars</h2>
        <ul className="space-y-5">
          {pillars.map((p) => (
            <li key={p.title}>
              <h3 className="font-medium text-white">{p.title}</h3>
              <p className="text-sm text-neutral-400 mt-1">{p.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="subdomains" className="py-10 border-t border-neutral-800 space-y-3">
        <h2 className="text-xs uppercase tracking-widest text-neutral-500">Secondary Subdomains</h2>
        <p className="text-sm text-neutral-400">
          <a href="https://nhl.positd.com" className="text-white underline underline-offset-4">
            nhl.positd.com
          </a>{" "}
          — NHL GM dashboard, roster/cap modeling, and data sync sandbox.
        </p>
      </section>

      <section id="outside-it" className="py-10 border-t border-neutral-800 space-y-3">
        <h2 className="text-xs uppercase tracking-widest text-neutral-500">Outside IT</h2>
        <p className="text-sm text-neutral-400">
          <a href="https://slabtheorystudio.com" className="text-white underline underline-offset-4">
            slabtheorystudio.com
          </a>{" "}
          — Slab Theory Studio woodworking and resin commissions.
        </p>
      </section>

      <footer className="pt-8 border-t border-neutral-800 flex items-center justify-between text-sm text-neutral-500">
        <span>craig@positd.com</span>
        <a href="mailto:craig@positd.com" className="text-neutral-300 hover:underline">Email</a>
      </footer>
    </main>
  );
}
