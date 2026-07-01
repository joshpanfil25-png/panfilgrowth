import { useReveal, useContactForm } from '../lib'
import {
  brand,
  experience,
  prototype,
  costEngineering,
  psychology,
  marketEntry,
  adaptiveReuse,
  scale,
  contact,
  footer,
  stats,
} from '../content'

/* ============================================================================
   DESIGN 3 / WARM / HUMAN
   Muted sage + warm neutrals, soft clay accent. Gentle curves, rounded
   geometry, texture. Humanist sans (Plus Jakarta Sans) with Fraunces accents.
   Frames Adam as a trusted operator-side advisor.
   Signature element: tangible, physical adaptive-reuse cards.
   ========================================================================== */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-4 py-1.5 font-jakarta text-xs font-semibold uppercase tracking-wider text-sage-700">
      <span className="h-1.5 w-1.5 rounded-full bg-clay" />
      {children}
    </span>
  )
}

function Reveal({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
}) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref} className={`reveal-init ${className}`}>
      {children}
    </Tag>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-sage-200 text-sage-700">
        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
          <path d="M2 6.5L5 9L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-jakarta text-[15px] leading-relaxed text-sage-900/80">
        {children}
      </span>
    </li>
  )
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-fraunces text-2xl font-medium italic leading-snug text-sage-900 md:text-3xl">
      &ldquo;{children}&rdquo;
    </p>
  )
}

const navLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Approach', href: '#approach' },
  { label: 'Cost Engineering', href: '#cost-engineering' },
  { label: 'Deployment', href: '#deployment' },
  { label: 'Contact', href: '#contact' },
]

export default function Design3() {
  const form = useContactForm()

  return (
    <div className="min-h-screen bg-warmneutral font-jakarta text-sage-900 selection:bg-sage-200">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sage-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 px-4 pt-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-sage-200/70 bg-warmneutral/85 px-5 py-3 shadow-sm backdrop-blur">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-600 font-fraunces text-lg font-semibold text-white">
              P
            </span>
            <span className="font-jakarta text-base font-bold tracking-tight text-sage-900">
              Panfil Growth
            </span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full font-jakarta text-sm font-medium text-sage-900/70 outline-none transition-colors hover:text-sage-900 focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-warmneutral"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-sage-700 px-5 py-2.5 font-jakarta text-sm font-semibold text-white outline-none transition-colors hover:bg-sage-900 focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-warmneutral"
          >
            Schedule a Call
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" className="px-4 pt-10 md:pt-16">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-sage-50 px-6 py-16 shadow-sm md:px-16 md:py-24">
              {/* soft organic shapes */}
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage-100 opacity-70 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-clay/10 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative grid items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <Eyebrow>{brand.tagline}</Eyebrow>
                  <h1 className="mt-6 font-fraunces text-4xl font-semibold leading-[1.08] text-sage-900 sm:text-5xl md:text-6xl">
                    We speak contractor.
                    <br />
                    We protect capital.
                  </h1>
                  <p className="mt-6 max-w-xl font-jakarta text-lg leading-relaxed text-sage-900/70">
                    {brand.heroSubhead}
                  </p>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href="#contact"
                      className="rounded-full bg-clay px-7 py-3.5 font-jakarta text-sm font-semibold text-white shadow-sm outline-none transition-transform hover:-translate-y-0.5 hover:bg-[#b8794f] focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-sage-50"
                    >
                      {brand.primaryCta}
                    </a>
                    <a
                      href="#experience"
                      className="rounded-full border border-sage-200 bg-white px-7 py-3.5 font-jakarta text-sm font-semibold text-sage-900 outline-none transition-colors hover:bg-sage-100 focus-visible:ring-2 focus-visible:ring-clay"
                    >
                      See the experience
                    </a>
                  </div>
                </div>

                {/* Advisor card */}
                <div className="lg:col-span-5">
                  <div className="rounded-3xl border border-sage-200/70 bg-white p-7 shadow-sm">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-600 font-fraunces text-2xl font-semibold text-white">
                        A
                      </span>
                      <div>
                        <div className="font-jakarta text-base font-bold text-sage-900">
                          Adam Panfil
                        </div>
                        <div className="font-jakarta text-sm text-sage-600">
                          Owner-side advisor
                        </div>
                      </div>
                    </div>
                    <p className="mt-5 font-jakarta text-sm leading-relaxed text-sage-900/70">
                      {brand.positioning}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="px-4 py-14">
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <Reveal
                key={s.label}
                className="rounded-3xl border border-sage-200/70 bg-white p-6 text-center shadow-sm"
              >
                <div className="font-fraunces text-4xl font-semibold text-sage-700">
                  {s.value}
                </div>
                <div className="mt-2 font-jakarta text-sm leading-snug text-sage-900/60">
                  {s.label}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <Eyebrow>{experience.eyebrow}</Eyebrow>
                  <h2 className="mt-6 font-fraunces text-3xl font-semibold leading-tight text-sage-900 md:text-4xl">
                    Built on real operating responsibility
                  </h2>
                  <p className="mt-6 font-jakarta leading-relaxed text-sage-900/70">
                    {experience.body}
                  </p>
                  <div className="mt-8 rounded-3xl bg-sage-600 p-7 text-white">
                    <PullQuoteLight>{experience.pullQuote}</PullQuoteLight>
                  </div>
                </Reveal>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <Reveal className="rounded-3xl border border-sage-200/70 bg-white p-8 shadow-sm">
                  <ul className="space-y-5">
                    {experience.points.map((p) => (
                      <Bullet key={p}>{p}</Bullet>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PROTOTYPE */}
        <section id="approach" className="px-4 py-16">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-sage-50 px-6 py-14 md:px-14">
            <Reveal>
              <div className="max-w-3xl">
                <Eyebrow>{prototype.eyebrow}</Eyebrow>
                <p className="mt-6 font-fraunces text-2xl font-medium leading-snug text-sage-900 md:text-3xl">
                  {prototype.intro}
                </p>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Reveal className="rounded-3xl border border-sage-200/70 bg-white p-8 shadow-sm">
                <h3 className="font-jakarta text-sm font-bold uppercase tracking-wider text-sage-600">
                  A repeatable layout model
                </h3>
                <ul className="mt-5 space-y-4">
                  {prototype.list.map((p) => (
                    <Bullet key={p}>{p}</Bullet>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="rounded-3xl border border-sage-200/70 bg-white p-8 shadow-sm">
                <h3 className="font-jakarta text-sm font-bold uppercase tracking-wider text-sage-600">
                  {prototype.benefitIntro}
                </h3>
                <ul className="mt-5 space-y-4">
                  {prototype.benefits.map((p) => (
                    <Bullet key={p}>{p}</Bullet>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal className="mt-10 flex flex-col items-start gap-6 rounded-3xl bg-clay/10 p-8 md:flex-row md:items-center md:justify-between">
              <PullQuote>{prototype.pullQuote}</PullQuote>
              <span className="rounded-full bg-clay px-5 py-2 font-jakarta text-sm font-semibold text-white">
                {prototype.closer}
              </span>
            </Reveal>
          </div>
        </section>

        {/* COST ENGINEERING */}
        <section id="cost-engineering" className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-3xl">
                <Eyebrow>{costEngineering.eyebrow}</Eyebrow>
                <h2 className="mt-6 font-fraunces text-3xl font-semibold leading-tight text-sage-900 md:text-4xl">
                  {costEngineering.heading}
                </h2>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <Reveal>
                  <p className="font-jakarta text-lg leading-relaxed text-sage-900/80">
                    {costEngineering.body}
                  </p>
                  <p className="mt-4 font-jakarta leading-relaxed text-sage-900/70">
                    {costEngineering.body2}
                  </p>
                  <p className="mt-4 font-jakarta leading-relaxed text-sage-900/70">
                    {costEngineering.partner}
                  </p>
                </Reveal>
                <Reveal className="rounded-3xl border border-sage-200/70 bg-white p-7 shadow-sm">
                  <h3 className="font-jakarta text-sm font-bold uppercase tracking-wider text-sage-600">
                    {costEngineering.includesIntro}
                  </h3>
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                    {costEngineering.includes.map((p) => (
                      <Bullet key={p}>{p}</Bullet>
                    ))}
                  </ul>
                </Reveal>
              </div>

              {/* proof card */}
              <div className="lg:col-span-5">
                <Reveal className="rounded-3xl bg-sage-900 p-8 text-white shadow-sm">
                  <p className="font-jakarta text-xs font-semibold uppercase tracking-wider text-sage-200">
                    Scope analysis in practice
                  </p>
                  <div className="mt-6 flex items-end justify-between gap-4">
                    <div>
                      <div className="font-jakarta text-xs text-sage-200/80">Bid received</div>
                      <div className="mt-1 font-fraunces text-3xl font-semibold text-sage-200/60 line-through">
                        {costEngineering.proof.bidValue}
                      </div>
                    </div>
                    <svg className="mb-2 h-6 w-8 text-clay" viewBox="0 0 32 24" fill="none" aria-hidden="true">
                      <path d="M2 12h26m0 0l-8-8m8 8l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="text-right">
                      <div className="font-jakarta text-xs text-clay">Should be closer to</div>
                      <div className="mt-1 font-fraunces text-5xl font-semibold text-white">
                        {costEngineering.proof.scopeValue}
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 border-t border-white/10 pt-5 font-jakarta text-sm leading-relaxed text-sage-100/90">
                    {costEngineering.proof.text}
                  </p>
                </Reveal>
              </div>
            </div>
            <Reveal className="mt-10 grid items-center gap-6 rounded-3xl bg-sage-50 p-8 md:grid-cols-2">
              <p className="font-jakarta leading-relaxed text-sage-900/70">
                {costEngineering.grounded}
              </p>
              <PullQuote>{costEngineering.pullQuote}</PullQuote>
            </Reveal>
          </div>
        </section>

        {/* PSYCHOLOGY + MARKET ENTRY */}
        <section id="psychology" className="px-4 py-16">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
            <Reveal className="rounded-[2rem] border border-sage-200/70 bg-white p-8 shadow-sm md:p-10">
              <Eyebrow>{psychology.eyebrow}</Eyebrow>
              <h3 className="mt-5 font-fraunces text-2xl font-semibold text-sage-900 md:text-3xl">
                {psychology.heading}
              </h3>
              <p className="mt-4 font-jakarta leading-relaxed text-sage-900/70">
                {psychology.body}
              </p>
              <ul className="mt-6 space-y-4">
                {psychology.list.map((p) => (
                  <Bullet key={p}>{p}</Bullet>
                ))}
              </ul>
              <p className="mt-7 font-jakarta font-semibold text-sage-700">
                {psychology.closer}
              </p>
            </Reveal>
            <Reveal
              className="rounded-[2rem] bg-sage-700 p-8 text-white shadow-sm md:p-10"
              as="div"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 font-jakarta text-xs font-semibold uppercase tracking-wider text-sage-100">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                {marketEntry.eyebrow}
              </span>
              <h3 className="mt-5 font-fraunces text-2xl font-semibold md:text-3xl">
                {marketEntry.heading}
              </h3>
              <p className="mt-4 font-jakarta leading-relaxed text-sage-100/90">
                {marketEntry.body}
              </p>
              <ul className="mt-6 space-y-4">
                {marketEntry.list.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-white/15 text-clay">
                      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
                        <path d="M2 6.5L5 9L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="font-jakarta text-[15px] leading-relaxed text-sage-100/90">
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 font-jakarta font-semibold text-clay">
                {marketEntry.closer}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ADAPTIVE REUSE / signature tangible cards */}
        <section id="adaptive-reuse" className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-3xl">
                <Eyebrow>{adaptiveReuse.eyebrow}</Eyebrow>
                <h2 className="mt-6 font-fraunces text-3xl font-semibold leading-tight text-sage-900 md:text-4xl">
                  {adaptiveReuse.heading}
                </h2>
                <p className="mt-5 font-jakarta text-lg leading-relaxed text-sage-900/70">
                  {adaptiveReuse.body}
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {adaptiveReuse.cards.map((c) => (
                <Reveal
                  key={c.title}
                  className="group overflow-hidden rounded-3xl border border-sage-200/70 bg-white shadow-sm transition-transform hover:-translate-y-1"
                >
                  {/* physical blueprint-like top panel */}
                  <div className="relative h-40 bg-sage-100">
                    <div
                      className="absolute inset-0 opacity-60"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(92,122,75,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(92,122,75,0.12) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                      aria-hidden="true"
                    />
                    <div className="absolute inset-5 rounded-xl border-2 border-dashed border-sage-400/70" aria-hidden="true" />
                    <div className="absolute bottom-4 left-5 rounded-full bg-white/90 px-3 py-1 font-jakarta text-xs font-semibold text-sage-700 shadow-sm">
                      Adaptive reuse
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="font-fraunces text-xl font-semibold text-sage-900">
                      {c.title}
                    </h3>
                    <p className="mt-3 font-jakarta text-sm leading-relaxed text-sage-900/70">
                      {c.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SCALE */}
        <section id="deployment" className="px-4 py-16">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-sage-900 px-6 py-16 text-white md:px-14">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-jakarta text-xs font-semibold uppercase tracking-wider text-sage-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                    {scale.eyebrow}
                  </span>
                  <h2 className="mt-6 font-fraunces text-3xl font-semibold leading-tight md:text-4xl">
                    {scale.heading}
                  </h2>
                  <p className="mt-5 font-jakarta leading-relaxed text-sage-100/80">
                    {scale.body}
                  </p>
                  <p className="mt-7 font-fraunces text-2xl font-medium italic text-clay">
                    {scale.closer}
                  </p>
                </Reveal>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <Reveal className="grid gap-4 sm:grid-cols-2">
                  {scale.list.map((p) => (
                    <div
                      key={p}
                      className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-clay/20 text-clay">
                        <svg viewBox="0 0 12 12" className="h-4 w-4" fill="none" aria-hidden="true">
                          <path d="M2 6.5L5 9L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <p className="mt-4 font-jakarta text-[15px] font-medium leading-snug text-white">
                        {p}
                      </p>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-4 py-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-sage-200/70 bg-sage-50 shadow-sm">
            <div className="grid lg:grid-cols-12">
              <div className="p-8 md:p-12 lg:col-span-5">
                <Eyebrow>{contact.eyebrow}</Eyebrow>
                <h2 className="mt-6 font-fraunces text-3xl font-semibold text-sage-900 md:text-4xl">
                  {contact.heading}
                </h2>
                <p className="mt-5 font-jakarta text-lg leading-relaxed text-sage-900/70">
                  {contact.body}
                </p>
                <div className="mt-8 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-600 font-fraunces text-lg font-semibold text-white">
                    A
                  </span>
                  <div>
                    <div className="font-jakarta text-sm font-bold text-sage-900">Adam Panfil</div>
                    <a
                      href={`mailto:${brand.email}`}
                      className="font-jakarta text-sm text-sage-600 underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-clay"
                    >
                      {brand.email}
                    </a>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 md:p-12 lg:col-span-7">
                <form onSubmit={form.submit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {contact.fields
                      .filter((f) => f.type !== 'textarea')
                      .map((f) => (
                        <div key={f.name} className={f.name === 'name' ? 'sm:col-span-2' : ''}>
                          <label
                            htmlFor={`d3-${f.name}`}
                            className="block font-jakarta text-sm font-semibold text-sage-900"
                          >
                            {f.label}
                            {f.required && <span className="text-clay"> *</span>}
                          </label>
                          <input
                            id={`d3-${f.name}`}
                            name={f.name}
                            type={f.type}
                            required={f.required}
                            value={form.state[f.name as keyof typeof form.state]}
                            onChange={form.update(f.name as keyof typeof form.state)}
                            className="mt-2 w-full rounded-2xl border border-sage-200 bg-warmneutral px-4 py-3 font-jakarta text-sage-900 outline-none transition-colors placeholder:text-sage-400 focus:border-sage-400 focus-visible:ring-2 focus-visible:ring-clay/40"
                          />
                        </div>
                      ))}
                  </div>
                  <div>
                    <label
                      htmlFor="d3-message"
                      className="block font-jakarta text-sm font-semibold text-sage-900"
                    >
                      Message <span className="text-clay">*</span>
                    </label>
                    <textarea
                      id="d3-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us about your project scope, timeline, or questions"
                      value={form.state.message}
                      onChange={form.update('message')}
                      className="mt-2 w-full resize-y rounded-2xl border border-sage-200 bg-warmneutral px-4 py-3 font-jakarta text-sage-900 outline-none transition-colors placeholder:text-sage-400 focus:border-sage-400 focus-visible:ring-2 focus-visible:ring-clay/40"
                    />
                  </div>
                  <div className="flex items-center gap-4 pt-1">
                    <button
                      type="submit"
                      className="rounded-full bg-clay px-7 py-3.5 font-jakarta text-sm font-semibold text-white shadow-sm outline-none transition-transform hover:-translate-y-0.5 hover:bg-[#b8794f] focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    >
                      {contact.button}
                    </button>
                    {form.sent && (
                      <span role="status" className="font-jakarta text-sm text-sage-600">
                        Opening your mail client.
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="px-4 pb-10">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-sage-900 px-6 py-14 text-white md:px-14">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-600 font-fraunces text-lg font-semibold text-white">
                    P
                  </span>
                  <span className="font-jakarta text-base font-bold">Panfil Growth</span>
                </div>
                <p className="mt-4 max-w-sm font-jakarta text-sm leading-relaxed text-sage-100/70">
                  {footer.line}
                </p>
              </div>
              <div className="md:col-span-3 md:col-start-7">
                <h4 className="font-jakarta text-xs font-semibold uppercase tracking-wider text-clay">
                  {footer.navigate.heading}
                </h4>
                <ul className="mt-4 space-y-2">
                  {footer.navigate.items.map((i) => (
                    <li key={i.href}>
                      <a
                        href={i.href}
                        className="rounded font-jakarta text-sm text-sage-100/80 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-clay"
                      >
                        {i.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3">
                <h4 className="font-jakarta text-xs font-semibold uppercase tracking-wider text-clay">
                  {footer.services.heading}
                </h4>
                <ul className="mt-4 space-y-2">
                  {footer.services.items.map((i) => (
                    <li key={i} className="font-jakarta text-sm text-sage-100/80">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12 border-t border-white/10 pt-6">
              <p className="font-jakarta text-xs text-sage-100/60">{footer.copyright}</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

function PullQuoteLight({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-fraunces text-xl font-medium italic leading-snug text-white md:text-2xl">
      &ldquo;{children}&rdquo;
    </p>
  )
}
