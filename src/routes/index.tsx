import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mpho — Designer Portfolio" },
      { name: "description", content: "Selected design work by Mpho: brand identity, editorial and digital." },
      { property: "og:title", content: "Mpho — Designer Portfolio" },
      { property: "og:description", content: "Selected design work by Mpho: brand identity, editorial and digital." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const projects = [
  { n: "01", title: "Camp Nou Nights", kind: "Brand identity", year: "2026", tone: "bg-primary text-primary-foreground" },
  { n: "02", title: "Rambla Press", kind: "Editorial design", year: "2025", tone: "bg-secondary text-secondary-foreground" },
  { n: "03", title: "Gràcia Market", kind: "Packaging", year: "2025", tone: "bg-accent text-accent-foreground" },
  { n: "04", title: "Mosaic App", kind: "Digital product", year: "2024", tone: "bg-foreground text-background" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="flex items-center justify-between px-6 py-5 md:px-12">
        <span className="font-display text-3xl tracking-wide">MPHO</span>
        <nav className="flex gap-6 font-display text-xl tracking-wider">
          <a href="#work" className="hover:text-secondary">Work</a>
          <a href="#about" className="hover:text-secondary">About</a>
          <a href="#contact" className="hover:text-secondary">Contact</a>
        </nav>
      </header>

      <section className="relative overflow-hidden px-6 pb-16 pt-10 md:px-12">
        <div className="stripes absolute inset-y-0 right-0 hidden w-1/3 md:block" aria-hidden />
        <p className="relative font-display text-2xl tracking-[0.3em] text-secondary">DESIGNER · PORTFOLIO</p>
        <h1 className="relative mt-4 max-w-4xl font-display text-[clamp(4rem,13vw,11rem)] leading-[0.85] uppercase">
          Més que <span className="text-secondary">un</span> disseny.
        </h1>
        <p className="relative mt-8 max-w-xl text-lg text-muted-foreground">
          I'm Mpho, a designer crafting bold identities, editorial layouts and digital products with
          the passion of match day.
        </p>
      </section>

      <section id="work" className="px-6 py-16 md:px-12">
        <h2 className="font-display text-6xl uppercase">Selected work</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.n} className={`${p.tone} group flex min-h-72 flex-col justify-between rounded-sm p-8 transition-transform hover:-translate-y-1`}>
              <div className="flex justify-between font-display text-2xl">
                <span>{p.n}</span>
                <span>{p.year}</span>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest opacity-80">{p.kind}</p>
                <h3 className="font-display text-5xl uppercase leading-none">{p.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="grid gap-10 bg-primary px-6 py-20 text-primary-foreground md:grid-cols-2 md:px-12">
        <h2 className="font-display text-6xl uppercase leading-none">About<br /><span className="text-accent">me</span></h2>
        <div className="space-y-4 text-lg">
          <p>Eight years designing for clubs, publishers and start-ups. I believe in strong type, honest colour and ideas that hold up under pressure.</p>
          <div className="flex flex-wrap gap-3 pt-2 font-display text-xl tracking-wider">
            {["Branding", "Typography", "Editorial", "UI Design"].map((s) => (
              <span key={s} className="rounded-sm border border-primary-foreground/40 px-4 py-1">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24 text-center md:px-12">
        <p className="font-display text-2xl tracking-[0.3em] text-secondary">LET'S WORK TOGETHER</p>
        <a href="mailto:hello@example.com" className="mt-4 inline-block font-display text-[clamp(2.5rem,8vw,7rem)] uppercase leading-none hover:text-secondary">
          hello@example.com
        </a>
      </section>

      <footer className="stripes-h h-3" aria-hidden />
    </div>
  );
}
