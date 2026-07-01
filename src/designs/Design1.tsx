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
   DESIGN 1 / INSTITUTIONAL / CORPORATE
   Deep navy + slate, steel accent. Strong grid, serif display headlines,
   sans body, rules and dividers, disciplined spacing. Credit-worthy.
   Signature element: the $30k vs $15k proof rendered as hard evidence.
   ========================================================================== */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-steel" />
      <span className="font-sansBody text-xs font-semibold uppercase tracking-[0.22em] text-steel">
        {children}
      </span>
    </div>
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

function CheckRow({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 border-b border-navy-800/60 py-3 last:border-b-0">
      <svg
        className="mt-1 h-4 w-4 flex-none text-steel"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path d="M2 8.5L6 12.5L14 3.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="font-sansBody text-[15px] leading-relaxed text-slate-200">
        {children}
      </span>
    </li>
  )
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="border-l-2 border-steel pl-6">
      <p className="font-serifDisplay text-2xl font-medium italic leading-snug text-white md:text-[26px]">
        {children}
      </p>
    </blockquote>
  )
}

const navLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Approach', href: '#approach' },
  { label: 'Cost Engineering', href: '#cost-engineering' },
  { label: 'Deployment', href: '#deployment' },
  { label: 'Contact', href: '#contact' },
]

export default function Design1() {
  const form = useContactForm()

  return (
    <div className="min-h-screen bg-navy-950 font-sansBody text-slate-200 selection:bg-steel/40">
      {/* Skip link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900"
      >
        Skip to content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-navy-800 bg-navy-950/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-serifDisplay text-lg font-bold tracking-wide text-white">
              PANFIL
            </span>
            <span className="font-sansBody text-lg font-light tracking-[0.2em] text-steel">
              GROWTH
            </span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded font-sansBody text-sm text-slate-300 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-sm border border-steel/60 px-4 py-2 font-sansBody text-xs font-semibold uppercase tracking-wider text-white outline-none transition-colors hover:bg-steel/15 focus-visible:ring-2 focus-visible:ring-steel"
          >
            Schedule a Call
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" className="relative overflow-hidden border-b border-navy-800">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(127,155,193,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(127,155,193,0.06) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>{brand.tagline}</Eyebrow>
              <h1 className="mt-8 font-serifDisplay text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl">
                We Speak Contractor.
                <br />
                <span className="text-steel">We Protect Capital.</span>
              </h1>
              <p className="mt-7 max-w-xl font-sansBody text-lg leading-relaxed text-slate-300">
                {brand.heroSubhead}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="rounded-sm bg-steel px-7 py-3.5 font-sansBody text-sm font-semibold uppercase tracking-wider text-navy-950 outline-none transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  {brand.primaryCta}
                </a>
                <a
                  href="#cost-engineering"
                  className="font-sansBody text-sm font-medium text-slate-300 underline decoration-navy-700 underline-offset-4 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-steel"
                >
                  See the cost engineering approach
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border border-navy-800 bg-navy-900/60 p-7">
                <p className="font-sansBody text-sm leading-relaxed text-slate-300">
                  {brand.positioning}
                </p>
                <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-navy-800 bg-navy-800">
                  {stats.map((s) => (
                    <div key={s.label} className="bg-navy-900 p-4">
                      <div className="font-serifDisplay text-2xl font-bold text-white">
                        {s.value}
                      </div>
                      <div className="mt-1 font-sansBody text-[11px] leading-tight text-slate-400">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="border-b border-navy-800">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <Reveal>
              <Eyebrow>{experience.eyebrow}</Eyebrow>
            </Reveal>
            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal as="ul">
                  <ul>
                    {experience.points.map((p) => (
                      <CheckRow key={p}>{p}</CheckRow>
                    ))}
                  </ul>
                </Reveal>
              </div>
              <div className="lg:col-span-7 lg:border-l lg:border-navy-800 lg:pl-12">
                <Reveal>
                  <p className="font-sansBody text-lg leading-relaxed text-slate-300">
                    {experience.body}
                  </p>
                  <div className="mt-10">
                    <PullQuote>{experience.pullQuote}</PullQuote>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PROTOTYPE */}
        <section id="approach" className="border-b border-navy-800 bg-navy-900/40">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <Reveal>
              <Eyebrow>{prototype.eyebrow}</Eyebrow>
              <p className="mt-8 max-w-3xl font-serifDisplay text-2xl leading-snug text-white md:text-[28px]">
                {prototype.intro}
              </p>
            </Reveal>
            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              <Reveal className="rounded-sm border border-navy-800 bg-navy-950 p-8">
                <h3 className="font-sansBody text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                  Standardized across markets
                </h3>
                <ul className="mt-4">
                  {prototype.list.map((p) => (
                    <CheckRow key={p}>{p}</CheckRow>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="rounded-sm border border-navy-800 bg-navy-950 p-8">
                <h3 className="font-sansBody text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                  {prototype.benefitIntro}
                </h3>
                <ul className="mt-4">
                  {prototype.benefits.map((p) => (
                    <CheckRow key={p}>{p}</CheckRow>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-navy-800 pt-10 md:flex-row md:items-center">
              <PullQuote>{prototype.pullQuote}</PullQuote>
              <p className="font-sansBody text-sm font-semibold uppercase tracking-wider text-steel">
                {prototype.closer}
              </p>
            </Reveal>
          </div>
        </section>

        {/* COST ENGINEERING / signature evidence block */}
        <section id="cost-engineering" className="border-b border-navy-800">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <Reveal>
              <Eyebrow>{costEngineering.eyebrow}</Eyebrow>
              <h2 className="mt-8 max-w-3xl font-serifDisplay text-3xl font-bold leading-tight text-white md:text-4xl">
                {costEngineering.heading}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <Reveal>
                  <p className="font-sansBody text-lg leading-relaxed text-slate-300">
                    {costEngineering.body}
                  </p>
                  <p className="mt-5 font-sansBody leading-relaxed text-slate-400">
                    {costEngineering.body2}
                  </p>
                  <p className="mt-5 font-sansBody leading-relaxed text-slate-400">
                    {costEngineering.partner}
                  </p>
                </Reveal>
                <Reveal>
                  <p className="font-sansBody text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                    {costEngineering.includesIntro}
                  </p>
                  <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                    {costEngineering.includes.map((p) => (
                      <CheckRow key={p}>{p}</CheckRow>
                    ))}
                  </ul>
                </Reveal>
              </div>

              {/* Evidence card */}
              <div className="lg:col-span-5">
                <Reveal className="sticky top-24 rounded-sm border border-steel/40 bg-navy-900">
                  <div className="border-b border-navy-800 px-6 py-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                      Scope Analysis / Exhibit A
                    </p>
                  </div>
                  <div className="divide-y divide-navy-800">
                    <div className="flex items-center justify-between px-6 py-5">
                      <div>
                        <div className="font-sansBody text-xs uppercase tracking-wider text-slate-400">
                          Plumbing bid received
                        </div>
                        <div className="mt-1 font-sansBody text-sm text-slate-300">
                          Contractor face value
                        </div>
                      </div>
                      <div className="font-serifDisplay text-3xl font-bold text-slate-400 line-through decoration-red-400/70">
                        {costEngineering.proof.bidValue}
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-navy-950/60 px-6 py-5">
                      <div>
                        <div className="font-sansBody text-xs uppercase tracking-wider text-steel">
                          Scope analysis indicates
                        </div>
                        <div className="mt-1 font-sansBody text-sm text-white">
                          Labor hours plus materials
                        </div>
                      </div>
                      <div className="font-serifDisplay text-4xl font-bold text-white">
                        {costEngineering.proof.scopeValue}
                      </div>
                    </div>
                  </div>
                  <div className="px-6 py-5">
                    <p className="font-sansBody text-sm leading-relaxed text-slate-400">
                      {costEngineering.proof.text}
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>

            <Reveal className="mt-12 border-t border-navy-800 pt-10">
              <p className="max-w-3xl font-sansBody text-lg leading-relaxed text-slate-300">
                {costEngineering.grounded}
              </p>
              <div className="mt-8">
                <PullQuote>{costEngineering.pullQuote}</PullQuote>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PSYCHOLOGY + MARKET ENTRY, two column band */}
        <section className="border-b border-navy-800 bg-navy-900/40">
          <div className="mx-auto grid max-w-6xl gap-px bg-navy-800 md:grid-cols-2">
            <div className="bg-navy-950 px-6 py-16 md:px-10">
              <Reveal>
                <Eyebrow>{psychology.eyebrow}</Eyebrow>
                <h3 className="mt-6 font-serifDisplay text-2xl font-bold text-white md:text-3xl">
                  {psychology.heading}
                </h3>
                <p className="mt-5 font-sansBody leading-relaxed text-slate-300">
                  {psychology.body}
                </p>
                <ul className="mt-4">
                  {psychology.list.map((p) => (
                    <CheckRow key={p}>{p}</CheckRow>
                  ))}
                </ul>
                <p className="mt-6 font-sansBody text-sm font-semibold uppercase tracking-wider text-steel">
                  {psychology.closer}
                </p>
              </Reveal>
            </div>
            <div className="bg-navy-950 px-6 py-16 md:px-10">
              <Reveal>
                <Eyebrow>{marketEntry.eyebrow}</Eyebrow>
                <h3 className="mt-6 font-serifDisplay text-2xl font-bold text-white md:text-3xl">
                  {marketEntry.heading}
                </h3>
                <p className="mt-5 font-sansBody leading-relaxed text-slate-300">
                  {marketEntry.body}
                </p>
                <ul className="mt-4">
                  {marketEntry.list.map((p) => (
                    <CheckRow key={p}>{p}</CheckRow>
                  ))}
                </ul>
                <p className="mt-6 font-sansBody text-sm font-semibold uppercase tracking-wider text-steel">
                  {marketEntry.closer}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ADAPTIVE REUSE */}
        <section id="adaptive-reuse" className="border-b border-navy-800">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <Reveal>
              <Eyebrow>{adaptiveReuse.eyebrow}</Eyebrow>
              <h2 className="mt-8 font-serifDisplay text-3xl font-bold text-white md:text-4xl">
                {adaptiveReuse.heading}
              </h2>
              <p className="mt-6 max-w-3xl font-sansBody text-lg leading-relaxed text-slate-300">
                {adaptiveReuse.body}
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {adaptiveReuse.cards.map((c, i) => (
                <Reveal
                  key={c.title}
                  className="group rounded-sm border border-navy-800 bg-navy-900/60 p-7 transition-colors hover:border-steel/50"
                >
                  <div className="font-mono text-xs text-steel">
                    0{i + 1}
                  </div>
                  <h3 className="mt-4 font-serifDisplay text-xl font-bold text-white">
                    {c.title}
                  </h3>
                  <p className="mt-3 font-sansBody text-sm leading-relaxed text-slate-400">
                    {c.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SCALE */}
        <section id="deployment" className="border-b border-navy-800 bg-navy-900/40">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <Eyebrow>{scale.eyebrow}</Eyebrow>
                  <h2 className="mt-8 font-serifDisplay text-3xl font-bold leading-tight text-white md:text-4xl">
                    {scale.heading}
                  </h2>
                  <p className="mt-6 font-sansBody leading-relaxed text-slate-300">
                    {scale.body}
                  </p>
                </Reveal>
              </div>
              <div className="lg:col-span-7 lg:border-l lg:border-navy-800 lg:pl-12">
                <Reveal as="ul">
                  <ul className="grid gap-x-8 sm:grid-cols-2">
                    {scale.list.map((p) => (
                      <CheckRow key={p}>{p}</CheckRow>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className="mt-8">
                  <p className="font-serifDisplay text-2xl font-medium italic text-white">
                    {scale.closer}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-b border-navy-800">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <Eyebrow>{contact.eyebrow}</Eyebrow>
                  <h2 className="mt-8 font-serifDisplay text-3xl font-bold text-white md:text-4xl">
                    {contact.heading}
                  </h2>
                  <p className="mt-6 font-sansBody text-lg leading-relaxed text-slate-300">
                    {contact.body}
                  </p>
                  <a
                    href={`mailto:${brand.email}`}
                    className="mt-8 inline-block rounded font-mono text-sm text-steel underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-steel"
                  >
                    {brand.email}
                  </a>
                </Reveal>
              </div>
              <div className="lg:col-span-7">
                <Reveal
                  className="rounded-sm border border-navy-800 bg-navy-900/60 p-8"
                >
                  <form onSubmit={form.submit} noValidate>
                    <div className="grid gap-6 sm:grid-cols-2">
                      {contact.fields
                        .filter((f) => f.type !== 'textarea')
                        .map((f) => (
                          <div key={f.name} className={f.name === 'name' ? 'sm:col-span-2' : ''}>
                            <label
                              htmlFor={`d1-${f.name}`}
                              className="block font-sansBody text-xs font-semibold uppercase tracking-wider text-slate-400"
                            >
                              {f.label}
                              {f.required && <span className="text-steel"> *</span>}
                            </label>
                            <input
                              id={`d1-${f.name}`}
                              name={f.name}
                              type={f.type}
                              required={f.required}
                              value={form.state[f.name as keyof typeof form.state]}
                              onChange={form.update(f.name as keyof typeof form.state)}
                              className="mt-2 w-full rounded-sm border border-navy-700 bg-navy-950 px-4 py-3 font-sansBody text-white outline-none transition-colors placeholder:text-slate-500 focus:border-steel focus-visible:ring-2 focus-visible:ring-steel/50"
                            />
                          </div>
                        ))}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="d1-message"
                          className="block font-sansBody text-xs font-semibold uppercase tracking-wider text-slate-400"
                        >
                          Message <span className="text-steel">*</span>
                        </label>
                        <textarea
                          id="d1-message"
                          name="message"
                          required
                          rows={5}
                          placeholder="Tell us about your project scope, timeline, or questions"
                          value={form.state.message}
                          onChange={form.update('message')}
                          className="mt-2 w-full resize-y rounded-sm border border-navy-700 bg-navy-950 px-4 py-3 font-sansBody text-white outline-none transition-colors placeholder:text-slate-500 focus:border-steel focus-visible:ring-2 focus-visible:ring-steel/50"
                        />
                      </div>
                    </div>
                    <div className="mt-6 flex items-center gap-4">
                      <button
                        type="submit"
                        className="rounded-sm bg-steel px-7 py-3.5 font-sansBody text-sm font-semibold uppercase tracking-wider text-navy-950 outline-none transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                      >
                        {contact.button}
                      </button>
                      {form.sent && (
                        <span
                          role="status"
                          className="font-sansBody text-sm text-steel"
                        >
                          Opening your mail client.
                        </span>
                      )}
                    </div>
                  </form>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-navy-950">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex items-baseline gap-2">
                  <span className="font-serifDisplay text-xl font-bold text-white">
                    PANFIL
                  </span>
                  <span className="font-sansBody text-xl font-light tracking-[0.2em] text-steel">
                    GROWTH
                  </span>
                </div>
                <p className="mt-4 max-w-sm font-sansBody text-sm leading-relaxed text-slate-400">
                  {footer.line}
                </p>
              </div>
              <div className="md:col-span-3 md:col-start-7">
                <h4 className="font-sansBody text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                  {footer.navigate.heading}
                </h4>
                <ul className="mt-4 space-y-2">
                  {footer.navigate.items.map((i) => (
                    <li key={i.href}>
                      <a
                        href={i.href}
                        className="rounded font-sansBody text-sm text-slate-300 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-steel"
                      >
                        {i.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3">
                <h4 className="font-sansBody text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                  {footer.services.heading}
                </h4>
                <ul className="mt-4 space-y-2">
                  {footer.services.items.map((i) => (
                    <li
                      key={i}
                      className="font-sansBody text-sm text-slate-400"
                    >
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12 border-t border-navy-800 pt-6">
              <p className="font-sansBody text-xs text-slate-500">
                {footer.copyright}
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
