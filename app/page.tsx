const capabilities = [
  {
    title: "SaaS Product Websites",
    detail:
      "Conversion-driven landing pages, pricing flows, and positioning that turn visitors into qualified pipeline.",
  },
  {
    title: "Full-Stack App Development",
    detail:
      "Fast, scalable SaaS apps with clean architecture, modern frameworks, and maintainable code your team can extend.",
  },
  {
    title: "Design + Frontend Systems",
    detail:
      "Cohesive component systems, motion, and interaction design that make products feel premium and trustworthy.",
  },
  {
    title: "Growth Iteration",
    detail:
      "Ship quickly, test assumptions, and improve onboarding, retention, and activation through data-informed updates.",
  },
];

const process = [
  {
    step: "01",
    title: "Position",
    detail:
      "Clarify your audience, differentiators, and value proposition so every page and feature has a clear objective.",
  },
  {
    step: "02",
    title: "Build",
    detail:
      "Design and develop your experience end-to-end with speed, quality, and pixel-level attention to detail.",
  },
  {
    step: "03",
    title: "Scale",
    detail:
      "Optimize performance and conversion with iterative releases backed by analytics and real user behavior.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--ink-950)] text-[var(--ink-50)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,#38bdf8_0%,rgba(56,189,248,0)_38%),radial-gradient(circle_at_83%_18%,#fb7185_0%,rgba(251,113,133,0)_42%),radial-gradient(circle_at_48%_74%,#f59e0b_0%,rgba(245,158,11,0)_42%)] opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,10,23,0.42)_0%,rgba(6,10,23,0.9)_55%,rgba(6,10,23,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.14]" />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 pb-20 pt-8 sm:px-10 lg:px-16">
        <header className="flex items-center justify-between">
          <p className="font-[var(--font-space-grotesk)] text-sm uppercase tracking-[0.28em] text-[var(--ink-300)]">
            Sakari
          </p>
          <a
            href="#contact"
            className="rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-100)] backdrop-blur transition hover:bg-white/20"
          >
            Let&apos;s Build
          </a>
        </header>

        <section className="relative mt-20 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-cyan-200/30 bg-cyan-300/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100">
              SaaS Product Engineer + Designer
            </p>
            <h1 className="font-[var(--font-space-grotesk)] text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
              I build SaaS experiences that look elite and convert hard.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--ink-200)] sm:text-lg">
              I&apos;m Sakari. I help founders and teams turn ideas into polished SaaS products with sharp messaging,
              premium UI, and fast production-grade code.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-300 px-7 py-3 text-sm font-bold uppercase tracking-[0.1em] text-slate-950 transition hover:brightness-105"
              >
                Start a Project
              </a>
              <a
                href="#work"
                className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white/90 transition hover:bg-white/10"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-[0_30px_80px_rgba(2,8,23,0.55)] backdrop-blur">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-300)]">What I Deliver</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-[var(--ink-300)]">Launch speed</p>
                <p className="mt-2 font-[var(--font-space-grotesk)] text-3xl font-semibold text-white">2-6 weeks</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-[var(--ink-300)]">Focus</p>
                <p className="mt-2 text-lg text-white">Brand, UX, frontend, backend, and product iteration</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-[var(--ink-300)]">Ideal clients</p>
                <p className="mt-2 text-lg text-white">Early-stage SaaS founders and teams modernizing legacy products</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="mt-24">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="font-[var(--font-space-grotesk)] text-3xl font-semibold text-white sm:text-4xl">
              What I Can Do For You
            </h2>
            <p className="hidden max-w-md text-sm text-[var(--ink-300)] md:block">
              Built for teams that care about product quality, performance, and business outcomes.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {capabilities.map((item) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-200/50 hover:bg-white/[0.11]"
              >
                <h3 className="font-[var(--font-space-grotesk)] text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-[var(--ink-200)]">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur md:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--ink-300)]">Process</p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {process.map((item) => (
              <article key={item.step}>
                <p className="font-[var(--font-space-grotesk)] text-sm font-semibold tracking-[0.16em] text-cyan-200">
                  {item.step}
                </p>
                <h3 className="mt-2 font-[var(--font-space-grotesk)] text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-200)]">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-24 rounded-3xl border border-cyan-100/30 bg-gradient-to-r from-cyan-300/15 via-sky-300/10 to-amber-200/15 p-8 md:p-10">
          <h2 className="font-[var(--font-space-grotesk)] text-3xl font-semibold text-white sm:text-4xl">
            Need a SaaS site or product that actually performs?
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--ink-100)]">
            If you want modern design, clean engineering, and a partner who can ship fast without cutting corners, let&apos;s
            talk.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:hello@sakari.dev"
              className="rounded-full bg-white px-7 py-3 text-sm font-bold uppercase tracking-[0.1em] text-[var(--ink-900)] transition hover:bg-[var(--ink-100)]"
            >
              hello@sakari.dev
            </a>
            <a
              href="#"
              className="rounded-full border border-white/35 px-7 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-white/10"
            >
              Book a Call
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
