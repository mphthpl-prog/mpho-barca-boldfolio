import { createFileRoute } from "@tanstack/react-router";
import ba3Asset from "@/assets/evidence_ba3_certificate.jpg.asset.json";
import cosAsset from "@/assets/evidence_certificate_of_service.jpg.asset.json";
import cosPdf from "@/assets/evidence_certificate_of_service.pdf.asset.json";
import matricAsset from "@/assets/evidence_matric_certificate.jpg.asset.json";
import matricPdf from "@/assets/evidence_matric_certificate.pdf.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mpho Makate — Portfolio of Evidence | Technical Support Learner" },
      {
        name: "description",
        content:
          "Portfolio of evidence for Mpho Makate, a Technical Support learner in a MICT SETA learnership based in Midrand, Gauteng — helpdesk, hardware, software, cabling and customer service.",
      },
      { property: "og:title", content: "Mpho Makate — Portfolio of Evidence" },
      {
        property: "og:description",
        content:
          "Technical Support learner with IT Helpdesk, contact centre and administration experience at Digital Generation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const abilities = [
  {
    n: "01",
    title: "Troubleshooting Hardware",
    kind: "Fault finding",
    copy: "Diagnosing a desktop that powers on but shows no display and beeps continuously: checking the power cable and monitor connection, opening the case safely, removing and reseating the RAM, cleaning dust from the RAM slots, testing one RAM stick at a time, and confirming the machine boots correctly after reseating.",
    tone: "bg-primary text-primary-foreground",
  },
  {
    n: "02",
    title: "Troubleshooting Software",
    kind: "Windows desktop",
    copy: "Solving day-to-day Windows problems with the tools already on the machine — On-Screen Keyboard when a device fails, refreshing the desktop, Task Manager to end a stuck process, and Settings to correct the configuration that caused the fault.",
    tone: "bg-secondary text-secondary-foreground",
  },
  {
    n: "03",
    title: "Helpdesk & Ticket Logging",
    kind: "Freshdesk / Zendesk / ServiceNow",
    copy: "Logging a ticket correctly every time: collecting the user's details, writing an accurate problem description, choosing the right category and priority, assigning the ticket, resolving it and closing it with feedback to the user.",
    tone: "bg-accent text-accent-foreground",
  },
  {
    n: "04",
    title: "Network Cabling",
    kind: "Cat5e / Cat6",
    copy: "Understanding network cabling end to end — Cat5e and Cat6 cable, RJ45 connectors, crimping and testing cables, patch panels, wall outlets and cable management. Installing and replacing the cables that connect computers, printers and routers, then testing for connectivity faults.",
    tone: "bg-foreground text-background",
  },
  {
    n: "05",
    title: "Basic Coding",
    kind: "HTML / CSS",
    copy: "Working knowledge of how programs take input and produce output, HTML for page structure and forms, and CSS for styling — enough to read a page, fix a layout and understand what a developer is describing.",
    tone: "bg-primary text-primary-foreground",
  },
  {
    n: "06",
    title: "Customer Service & Administration",
    kind: "Users & records",
    copy: "Communicating professionally with users: listening, asking the right questions, explaining the solution in plain language, and keeping accurate records so the next person can pick the job up without asking.",
    tone: "bg-secondary text-secondary-foreground",
  },
];

const duties = [
  "Answered incoming calls and logged IT tickets for users with technical problems.",
  "Provided first-line technical support for hardware, software and network issues.",
  "Followed up on tickets and escalated unresolved issues to senior technicians.",
  "Worked as a Contact Centre Agent, handling customer queries professionally and meeting service targets.",
  "Worked as an Administrator, capturing data, filing documents, updating records and preparing reports.",
];

const practical = [
  {
    where: "At Digital Generation",
    items: [
      "Handled live calls and turned them into properly categorised tickets, then chased them to closure.",
      "Walked users through software fixes on the phone, and escalated what first line could not clear.",
      "Kept records and reports accurate because the admin side of the role depended on them.",
    ],
  },
  {
    where: "In class practicals",
    items: [
      "Rebuilt and reseated components on desktop machines to reproduce and clear boot faults.",
      "Crimped and tested Cat5e and Cat6 leads, and terminated them at patch panels and wall outlets.",
      "Practised ticket logging end to end, from user details through to closing feedback.",
    ],
  },
];

type EvidenceItem = {
  tag: string;
  label: string;
  img: string;
  alt: string;
  doc: string | null;
};

const evidence: EvidenceItem[] = [
  {
    tag: "Certificate",
    label:
      "National Certificate: Business Administration Services Level 03 — Services SETA, SAQA ID 23655, 126 credits, issued 28 September 2026",
    img: ba3Asset.url,
    alt: "Services SETA Certificate of Competence for Thapelo Makate: National Certificate Business Administration Services Level 03, SAQA ID 23655, 126 credits, issued 28 September 2026",
    doc: null,
  },
  {
    tag: "Certificate",
    label:
      "Certificate of Service — Alviva Shared Management Services, deployed at DG as Contact Centre Agent, 01/07/2024 to 25/03/2025",
    img: cosAsset.url,
    alt: "Certificate of Service for Thapelo Makate, employed by Alviva Shared Management Services and deployed at DG as Contact Centre Agent from 01/07/2024 to 25/03/2025",
    doc: cosPdf.url,
  },
  {
    tag: "Certificate",
    label: "National Senior Certificate — Thapelo Mpho Makate",
    img: matricAsset.url,
    alt: "National Senior Certificate awarded to Thapelo Mpho Makate, listing subjects, percentages and achievement levels",
    doc: matricPdf.url,
  },
];

const chips = ["Helpdesk", "Hardware", "Software", "Cabling", "Ticketing", "Customer Service"];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-12">
        <span className="font-display text-3xl tracking-wide">MPHO MAKATE</span>
        <nav className="flex flex-wrap gap-5 font-display text-lg tracking-wider md:gap-6">
          <a href="#about" className="hover:text-secondary">About</a>
          <a href="#education" className="hover:text-secondary">Education</a>
          <a href="#experience" className="hover:text-secondary">Experience</a>
          <a href="#abilities" className="hover:text-secondary">Abilities</a>
          <a href="#evidence" className="hover:text-secondary">Evidence</a>
          <a href="#contact" className="hover:text-secondary">Contact</a>
        </nav>
      </header>

      <section className="relative overflow-hidden px-6 pb-16 pt-10 md:px-12">
        <div className="stripes absolute inset-y-0 right-0 hidden w-1/3 md:flex md:items-center md:justify-center" aria-hidden>
          <svg viewBox="0 0 200 240" className="w-40 drop-shadow-2xl lg:w-56" data-testid="hero-badge">
            <defs>
              <clipPath id="crest"><path d="M100 6 C150 6 186 14 194 20 C196 120 160 196 100 234 C40 196 4 120 6 20 C14 14 50 6 100 6 Z" /></clipPath>
            </defs>
            <g clipPath="url(#crest)">
              <rect width="200" height="240" fill="var(--primary)" />
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x={20 + i * 36} y="96" width="18" height="150" fill="var(--secondary)" />
              ))}
              <rect x="0" y="0" width="100" height="96" fill="#f4f1ea" />
              <path d="M44 0 h12 v96 h-12z M0 42 h100 v12 h-100z" fill="#c8102e" />
              <rect x="100" y="0" width="100" height="96" fill="var(--accent)" />
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={110 + i * 22} y="0" width="10" height="96" fill="#c8102e" />
              ))}
              <rect x="0" y="86" width="200" height="22" fill="#f4f1ea" />
              <text x="100" y="103" textAnchor="middle" fontFamily="var(--font-display)" fontSize="20" letterSpacing="4" fill="var(--primary)">M · M</text>
            </g>
            <path d="M100 6 C150 6 186 14 194 20 C196 120 160 196 100 234 C40 196 4 120 6 20 C14 14 50 6 100 6 Z" fill="none" stroke="var(--accent)" strokeWidth="8" />
          </svg>
        </div>
        <p className="relative font-display text-2xl tracking-[0.3em] text-secondary">
          PORTFOLIO OF EVIDENCE · MIDRAND, GAUTENG
        </p>
        <h1 className="relative mt-4 font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.85] uppercase">
          Mpho <span className="text-secondary">Makate</span>
        </h1>
        <p className="relative mt-6 font-display text-3xl uppercase tracking-wider text-accent">
          Technical Support Learner — MICT SETA Learnership Programme
        </p>
        <p className="relative mt-8 max-w-2xl text-lg text-muted-foreground">
          I am a motivated and reliable Technical Support learner, currently an IT Support Intern at
          Mavis Strategic Partners, with a strong background in Business Administration and Customer
          Service combined with practical IT Helpdesk experience. I am passionate about IT and about
          helping users solve computer problems professionally.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3 font-display text-xl tracking-wider">
          {chips.map((c) => (
            <span key={c} className="rounded-sm border border-border px-4 py-1">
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
            I work best where people and machines meet. A user calls with a problem, and my job is to
            understand it, fix it or hand it over cleanly, and make sure the record shows exactly what
            happened.
          </p>
          <p>
            My training in Business Administration gave me the professional side of the job —
            communication, customer service and workplace ethics. My time on a live helpdesk gave me
            the technical side. Together they mean I can hold a conversation with a frustrated user
            and still diagnose the fault underneath.
          </p>
        </div>
      </section>

      <section id="education" className="px-6 py-20 md:px-12">
        <h2 className="font-display text-6xl uppercase">Education</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-sm border border-border bg-card p-8">
            <p className="font-display text-2xl tracking-wider text-secondary">Completed</p>
            <h3 className="mt-2 font-display text-5xl uppercase leading-none">
              Business Administration
            </h3>
            <p className="mt-2 font-display text-xl tracking-wider text-muted-foreground">
              NQF Level 3 · KVR Training
            </p>
            <p className="mt-4 max-w-md text-muted-foreground">
              This qualification taught me office administration, professional communication,
              customer service and workplace ethics — the habits I now use on every helpdesk call.
            </p>
          </article>
          <article className="rounded-sm bg-primary p-8 text-primary-foreground">
            <p className="font-display text-2xl tracking-wider text-accent">In progress</p>
            <h3 className="mt-2 font-display text-5xl uppercase leading-none">
              Technical Support Learnership
            </h3>
            <p className="mt-2 font-display text-xl tracking-wider opacity-80">
              Funded by MICT SETA
            </p>
            <p className="mt-4 max-w-md opacity-90">
              Practical, workplace-based training in technical support: fault finding, ticketing,
              hardware and network fundamentals, and the professional conduct expected in an IT
              environment.
            </p>
          </article>
        </div>
      </section>

      <section id="experience" className="bg-primary px-6 py-20 text-primary-foreground md:px-12">
        <h2 className="font-display text-6xl uppercase">Work Experience</h2>
        <div className="mt-10 border-l-2 border-primary-foreground/30 pl-8">
          <p className="font-display text-2xl tracking-wider text-accent">
            Current · IT Support Intern
          </p>
          <h3 className="mt-1 font-display text-5xl uppercase leading-none">
            Mavis Strategic Partners
          </h3>
          <p className="mt-4 max-w-2xl opacity-90">
            I am currently an IT Support Intern at Mavis Strategic Partners, working in a live
            workplace IT environment and applying the technical support skills I am training in.
          </p>
        </div>
        <div className="mt-12 border-l-2 border-primary-foreground/30 pl-8">
          <p className="font-display text-2xl tracking-wider text-accent">
            1 Year 6 Months · September 2023 – March 2025
          </p>
          <h3 className="mt-1 font-display text-5xl uppercase leading-none">Digital Generation</h3>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:gap-10">
            <div>
              <p className="font-display text-xl tracking-wider text-accent">Intern</p>
              <p className="text-sm uppercase tracking-widest opacity-75">
                September 2023 – June 2024
              </p>
            </div>
            <div>
              <p className="font-display text-xl tracking-wider text-accent">Employee</p>
              <p className="text-sm uppercase tracking-widest opacity-75">
                July 2024 – March 2025
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm uppercase tracking-widest opacity-75">
            IT Helpdesk Agent · Contact Centre Agent · Administrator
          </p>
          <ul className="mt-6 space-y-3">
            {duties.map((d) => (
              <li key={d} className="flex max-w-2xl gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="abilities" className="px-6 py-20 md:px-12">
        <h2 className="font-display text-6xl uppercase">Technical Abilities</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Six abilities I can demonstrate, each one learned on a real job or in a class practical.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {abilities.map((a) => (
            <article
              key={a.n}
              className={`${a.tone} flex min-h-72 flex-col justify-between rounded-sm p-8 transition-transform hover:-translate-y-1`}
            >
              <div className="flex justify-between font-display text-2xl">
                <span>{a.n}</span>
                <span className="text-sm uppercase tracking-widest opacity-80">{a.kind}</span>
              </div>
              <div>
                <h3 className="font-display text-5xl uppercase leading-none">{a.title}</h3>
                <p className="mt-3 max-w-sm text-sm opacity-90">{a.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="practical" className="px-6 pb-20 md:px-12">
        <h2 className="font-display text-6xl uppercase">Practical Experience</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {practical.map((p) => (
            <div key={p.where}>
              <p className="font-display text-2xl tracking-wider text-secondary">{p.where}</p>
              <ul className="mt-4 space-y-3">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary" aria-hidden />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="goal" className="bg-accent px-6 py-20 text-accent-foreground md:px-12">
        <h2 className="font-display text-6xl uppercase">Career Goal</h2>
        <p className="mt-6 max-w-3xl font-display text-[clamp(1.75rem,4vw,3.5rem)] uppercase leading-[1.05]">
          My goal is to become a qualified Technical Support Technician / IT Support Technician and
          grow in the IT industry, using my experience in Business Administration, Contact Centre and
          IT Helpdesk.
        </p>
      </section>

      <section id="evidence" className="px-6 py-20 md:px-12">
        <h2 className="font-display text-6xl uppercase">Portfolio of Evidence</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          The documents behind what is claimed on this page. Select any tile to open the full
          document.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {evidence.map((e, i) => (
            <figure
              key={e.label}
              className="flex flex-col overflow-hidden rounded-sm border border-border bg-card"
            >
              <div className="flex items-center justify-between px-5 py-3">
                <span className="font-display text-2xl text-muted-foreground/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rounded-sm border border-border px-2 py-0.5 font-display text-sm uppercase tracking-widest text-muted-foreground">
                  {e.tag}
                </span>
              </div>
              <a
                href={e.doc ?? e.img}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${e.label}`}
                className="block aspect-[3/4] bg-muted/40"
              >
                <img
                  src={e.img}
                  alt={e.alt}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </a>
              <figcaption className="flex items-start justify-between gap-3 p-5">
                <span className="text-sm text-muted-foreground">{e.label}</span>
                <span className="shrink-0 font-display text-sm uppercase tracking-widest text-secondary">
                  {e.doc ? "Open PDF" : "Open"}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contact" className="px-6 py-24 text-center md:px-12">
        <p className="font-display text-2xl tracking-[0.3em] text-secondary">AVAILABLE FOR TECHNICAL SUPPORT ROLES</p>
        <a
          href="mailto:mphthpl@gmail.com"
          className="mt-4 inline-block font-display text-[clamp(2rem,7vw,6rem)] uppercase leading-none hover:text-secondary"
        >
          mphthpl@gmail.com
        </a>
        <p className="mt-6 font-display text-xl tracking-wider text-muted-foreground">
          Midrand, Gauteng ·{" "}
          <a href="tel:+27682445695" className="hover:text-secondary">
            068 244 5695
          </a>
        </p>
      </section>

      <footer className="stripes-h h-3" aria-hidden />
    </div>
  );
}
