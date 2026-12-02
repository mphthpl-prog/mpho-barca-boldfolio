import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mpho — IT Technician Portfolio" },
      {
        name: "description",
        content:
          "Mpho is an IT technician with hands-on experience across support, networks, hardware and systems.",
      },
      { property: "og:title", content: "Mpho — IT Technician Portfolio" },
      {
        property: "og:description",
        content:
          "Hands-on IT support, networks, hardware and systems — one technician, many experiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  {
    n: "01",
    title: "Help Desk & Support",
    kind: "Tier 1 – 3",
    copy: "Diagnosing and fixing user issues fast, in person and remotely, with clear notes and no jargon.",
    tone: "bg-primary text-primary-foreground",
  },
  {
    n: "02",
    title: "Networks & Cabling",
    kind: "LAN / WAN / Wi-Fi",
    copy: "Racking, patching, configuring routers and switches, and tracing the fault nobody else can find.",
    tone: "bg-secondary text-secondary-foreground",
  },
  {
    n: "03",
    title: "Hardware & Repairs",
    kind: "Desktops / Laptops / Printers",
    copy: "Builds, upgrades, component swaps and data recovery that keep old machines earning their keep.",
    tone: "bg-accent text-accent-foreground",
  },
  {
    n: "04",
    title: "Systems Administration",
    kind: "Windows / Linux / Server",
    copy: "Accounts, permissions, updates, backups and monitoring set up once and kept healthy.",
    tone: "bg-foreground text-background",
  },
  {
    n: "05",
    title: "Security & Backup",
    kind: "Endpoint / Data",
    copy: "Antivirus, patching, access control and tested restores so a bad day never becomes a lost week.",
    tone: "bg-primary text-primary-foreground",
  },
  {
    n: "06",
    title: "CCTV & Access Control",
    kind: "Install / Service",
    copy: "Cameras, DVR/NVR, biometric readers and door control installed, configured and maintained.",
    tone: "bg-secondary text-secondary-foreground",
  },
];

const experience = [
  {
    years: "2024 — Now",
    role: "IT Technician",
    place: "Current employer",
    copy: "Own the day-to-day support for staff and systems: incidents, installations, network upkeep and vendor liaison.",
  },
  {
    years: "2022 — 2024",
    role: "Junior IT Support",
    place: "Previous employer",
    copy: "Desk-side support, imaging and deploying workstations, printer and peripheral fixes, inventory control.",
  },
  {
    years: "2021 — 2022",
    role: "IT Intern / Assistant",
    place: "First role",
    copy: "Cabling, hardware assembly, OS installs and learning how a real network behaves under pressure.",
  },
];

const skillGroups = [
  {
    group: "Systems",
    items: ["Windows 10/11", "Windows Server", "Linux (Ubuntu)", "Microsoft 365", "Active Directory"],
  },
  {
    group: "Network",
    items: ["TCP/IP & DNS", "Routers / Switches", "Wi-Fi design", "VPN setup", "Cabling & crimping"],
  },
  {
    group: "Hands-on",
    items: ["Hardware repair", "Data recovery", "Imaging & deployment", "CCTV / NVR", "Biometric access"],
  },
  {
    group: "Working style",
    items: ["Clear communication", "Documentation", "Calm under pressure", "Fast diagnosis", "Training users"],
  },
];

const certs = ["CompTIA A+", "CompTIA Network+", "Microsoft 365 Fundamentals", "CCNA (studying)"];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="flex items-center justify-between px-6 py-5 md:px-12">
        <span className="font-display text-3xl tracking-wide">MPHO</span>
        <nav className="flex gap-6 font-display text-xl tracking-wider">
          <a href="#services" className="hover:text-secondary">
            Services
          </a>
          <a href="#experience" className="hover:text-secondary">
            Experience
          </a>
          <a href="#skills" className="hover:text-secondary">
            Skills
          </a>
          <a href="#contact" className="hover:text-secondary">
            Contact
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden px-6 pb-16 pt-10 md:px-12">
        <div className="stripes absolute inset-y-0 right-0 hidden w-1/3 md:block" aria-hidden />
        <p className="relative font-display text-2xl tracking-[0.3em] text-secondary">
          IT TECHNICIAN · PORTFOLIO
        </p>
        <h1 className="relative mt-4 max-w-5xl font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.85] uppercase">
          Més que <span className="text-secondary">un</span> tècnic.
        </h1>
        <p className="relative mt-8 max-w-xl text-lg text-muted-foreground">
          I'm Mpho — an IT technician with experience across support, networks, hardware and systems.
          Whatever is broken, slow or unsecured, I find it, fix it and write down how so it stays fixed.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3 font-display text-xl tracking-wider">
          {["Support", "Networks", "Hardware", "Systems", "Security"].map((s) => (
            <span key={s} className="rounded-sm border border-border px-4 py-1">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section id="services" className="px-6 py-16 md:px-12">
        <h2 className="font-display text-6xl uppercase">What I do</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          A wide toolkit from years of different roles — the kind of work that keeps an office running.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.n}
              className={`${s.tone} group flex min-h-72 flex-col justify-between rounded-sm p-8 transition-transform hover:-translate-y-1`}
            >
              <div className="flex justify-between font-display text-2xl">
                <span>{s.n}</span>
                <span className="text-sm uppercase tracking-widest opacity-80">{s.kind}</span>
              </div>
              <div>
                <h3 className="font-display text-5xl uppercase leading-none">{s.title}</h3>
                <p className="mt-3 max-w-sm text-sm opacity-90">{s.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="bg-primary px-6 py-20 text-primary-foreground md:px-12">
        <h2 className="font-display text-6xl uppercase">Experience</h2>
        <ol className="mt-10 space-y-10 border-l-2 border-primary-foreground/30 pl-8">
          {experience.map((e) => (
            <li key={e.years} className="relative">
              <span
                className="absolute -left-[2.6rem] top-2 h-4 w-4 rounded-full bg-accent"
                aria-hidden
              />
              <p className="font-display text-2xl tracking-wider text-accent">{e.years}</p>
              <h3 className="mt-1 font-display text-4xl uppercase leading-none">{e.role}</h3>
              <p className="text-sm uppercase tracking-widest opacity-75">{e.place}</p>
              <p className="mt-2 max-w-xl">{e.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className="px-6 py-20 md:px-12">
        <h2 className="font-display text-6xl uppercase">Skills</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {skillGroups.map((g) => (
            <div key={g.group}>
              <p className="font-display text-2xl tracking-wider text-secondary">{g.group}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li
                    key={i}
                    className="rounded-sm border border-border bg-card px-3 py-1 text-sm text-card-foreground"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8">
          <p className="font-display text-2xl tracking-wider">Certifications</p>
          {certs.map((c) => (
            <span key={c} className="font-display text-xl tracking-wider text-muted-foreground">
              {c}
            </span>
          ))}
        </div>
      </section>

      <section id="about" className="grid gap-10 bg-secondary px-6 py-20 text-secondary-foreground md:grid-cols-2 md:px-12">
        <h2 className="font-display text-6xl uppercase leading-none">
          About<br />
          <span className="text-accent">me</span>
        </h2>
        <div className="space-y-4 text-lg">
          <p>
            I've worked in several IT environments, so I've learned to adapt quickly: new users, new
            gear, new networks. I like the practical side — getting hands on the machine, tracing the
            cable, reading the log.
          </p>
          <p>
            I care about the unglamorous parts too: backups that actually restore, labels on every
            port, and notes the next person can follow.
          </p>
        </div>
      </section>

      <section id="contact" className="px-6 py-24 text-center md:px-12">
        <p className="font-display text-2xl tracking-[0.3em] text-secondary">NEED AN IT TECHNICIAN?</p>
        <a
          href="mailto:hello@example.com"
          className="mt-4 inline-block font-display text-[clamp(2.5rem,8vw,7rem)] uppercase leading-none hover:text-secondary"
        >
          hello@example.com
        </a>
      </section>

      <footer className="stripes-h h-3" aria-hidden />
    </div>
  );
}
