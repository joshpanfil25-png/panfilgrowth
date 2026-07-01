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
   DESIGN 2 / MODERN MINIMAL / EDITORIAL
   Massive whitespace, oversized bold type as the hero itself. Near monochrome
   (paper white + ink black) with a single sharp accent. Asymmetric layout,
   dramatic type-scale contrast. The typography IS the design.
   Signature element: oversized kinetic type hero + large editorial figures.
   ========================================================================== */

const ACCENT = '#ff3b16'

function Index({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs text-[color:var(--accent)]">{n}</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-neutral-500">
        {label}
      </span>
      <span className="h-px flex-1 bg-neutral-200" />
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

export default function Design2() {
  const form = useContactForm()

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[#f7f6f3] font-archivo text-neutral-900 selection:bg-[color:var(--accent)] selection:text-white"
      style={{ ['--accent' as string]: ACCENT }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Minimal header, no chrome */}
      <header className="fixed inset-x-0 top-0 z-40 mix-blend-normal">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-12">
          <a href="#top" className="font-archivo text-sm font-black uppercase tracking-[0.2em]">
            Panfil<span className="text-[color:var(--accent)]">/</span>Growth
          </a>
          <a
            href="#contact"
            className="rounded-full border border-neutral-900 px-5 py-2 font-mono text-[11px] uppercase tracking-widest outline-none transition-colors hover:bg-neutral-900 hover:text-[#f7f6f3] focus-visible:ring-2 focus-visible:ring-[color:var(--accent)]"
          >
            Contact
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO / oversized kinetic type */}
        <section id="top" className="px-6 pt-32 md:px-12 md:pt-40">
          <div className="mx-auto max-w-[1400px]">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
              {brand.tagline}
            </p>
            <h1 className="mt-8 font-archivo font-black uppercase leading-[0.86] tracking-[-0.02em]">
              <span className="block text-[15vw] md:text-[12vw] lg:text-[8.5rem]">
                We Speak
              </span>
              <span className="block text-[15vw] text-[color:var(--accent)] md:text-[12vw] lg:text-[8.5rem]">
                Contractor.
              </span>
              <span className="mt-2 block text-[15vw] md:text-[12vw] lg:text-[8.5rem]">
                We Protect
              </span>
              <span className="block text-[15vw] md:text-[12vw] lg:text-[8.5rem]">
                Capital.
              </span>
            </h1>
          </div>
        </section>

        {/* Kinetic marquee */}
        <div
          className="mt-16 overflow-hidden border-y border-neutral-900 py-4"
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee whitespace-nowrap will-change-transform">
            {[0, 1].map((k) => (
              <span key={k} className="flex items-center">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span
                    key={i}
                    className="mx-6 font-archivo text-2xl font-black uppercase tracking-tight md:text-4xl"
                  >
                    Built for scale.
                    <span className="mx-6 text-[color:var(--accent)]">*</span>
                    Priced with discipline.
                    <span className="mx-6 text-[color:var(--accent)]">*</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* Subhead + positioning, asymmetric */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12">
            <div className="md:col-span-5 md:col-start-1">
              <Reveal>
                <p className="font-archivo text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                  {brand.heroSubhead}
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-5 md:col-start-8 md:pt-3">
              <Reveal>
                <p className="font-archivo text-lg leading-relaxed text-neutral-600">
                  {brand.positioning}
                </p>
                <a
                  href="#contact"
                  className="group mt-10 inline-flex items-center gap-3 font-archivo text-xl font-bold outline-none focus-visible:underline"
                >
                  <span className="border-b-2 border-[color:var(--accent)] pb-1">
                    {brand.primaryCta}
                  </span>
                  <span className="text-[color:var(--accent)] transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Large editorial figures */}
        <section className="border-y border-neutral-900 bg-neutral-900 text-[#f7f6f3]">
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                className={`border-neutral-700 p-8 md:p-12 ${
                  i < 2 ? 'border-b md:border-b-0' : ''
                } ${i % 2 === 0 ? 'border-r' : ''} ${
                  i !== 3 ? 'md:border-r' : ''
                }`}
              >
                <div className="font-archivo text-5xl font-black leading-none tracking-tight text-[color:var(--accent)] md:text-6xl">
                  {s.value}
                </div>
                <div className="mt-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-neutral-400">
                  {s.label}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Index n="01" label={experience.eyebrow} />
            </Reveal>
            <div className="mt-14 grid gap-12 md:grid-cols-12">
              <div className="md:col-span-7">
                <Reveal>
                  <p className="font-archivo text-2xl font-medium leading-snug tracking-tight md:text-[2rem]">
                    {experience.body}
                  </p>
                </Reveal>
                <Reveal>
                  <p className="mt-16 font-archivo text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
                    {experience.pullQuote.split('. ')[0]}.
                    <br />
                    <span className="text-[color:var(--accent)]">
                      {experience.pullQuote.split('. ')[1]}
                    </span>
                  </p>
                </Reveal>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <Reveal as="ol">
                  <ol className="space-y-6">
                    {experience.points.map((p, i) => (
                      <li key={p} className="flex gap-4">
                        <span className="font-mono text-xs text-[color:var(--accent)]">
                          0{i + 1}
                        </span>
                        <span className="font-archivo text-base leading-relaxed text-neutral-700">
                          {p}
                        </span>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PROTOTYPE */}
        <section id="approach" className="border-t border-neutral-900 px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Index n="02" label={prototype.eyebrow} />
            </Reveal>
            <div className="mt-14 grid gap-12 md:grid-cols-12">
              <div className="md:col-span-6">
                <Reveal>
                  <p className="font-archivo text-2xl font-medium leading-snug tracking-tight md:text-3xl">
                    {prototype.intro}
                  </p>
                </Reveal>
                <Reveal className="mt-12">
                  <p className="font-archivo text-3xl font-black leading-tight tracking-tight md:text-5xl">
                    Standardization is not aesthetic.
                    <br />
                    <span className="text-[color:var(--accent)]">
                      It is financial discipline.
                    </span>
                  </p>
                </Reveal>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <Reveal>
                  <ul className="divide-y divide-neutral-300">
                    {prototype.list.map((p) => (
                      <li
                        key={p}
                        className="py-4 font-archivo text-lg font-semibold tracking-tight"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className="mt-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                    {prototype.benefitIntro}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {prototype.benefits.map((p) => (
                      <li key={p} className="font-archivo text-base text-neutral-700">
                        <span className="mr-2 text-[color:var(--accent)]">/</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 font-archivo text-xl font-bold tracking-tight">
                    {prototype.closer}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* COST ENGINEERING / figures as editorial moment */}
        <section
          id="cost-engineering"
          className="border-t border-neutral-900 px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Index n="03" label={costEngineering.eyebrow} />
            </Reveal>
            <Reveal>
              <h2 className="mt-14 max-w-4xl font-archivo text-4xl font-black leading-[1.02] tracking-tight md:text-7xl">
                Most organizations review bids.{' '}
                <span className="text-[color:var(--accent)]">
                  We deconstruct them.
                </span>
              </h2>
            </Reveal>

            {/* $30k -> $15k as huge editorial figures */}
            <Reveal className="mt-20 grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Bid received
                </p>
                <p className="mt-2 font-archivo text-6xl font-black leading-none tracking-tight text-neutral-400 line-through md:text-8xl">
                  {costEngineering.proof.bidValue}
                </p>
              </div>
              <div className="flex justify-center md:col-span-1">
                <span className="font-archivo text-4xl text-[color:var(--accent)] md:text-5xl">
                  &rarr;
                </span>
              </div>
              <div className="md:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--accent)]">
                  Scope analysis
                </p>
                <p className="mt-2 font-archivo text-7xl font-black leading-none tracking-tight md:text-9xl">
                  {costEngineering.proof.scopeValue}
                </p>
              </div>
              <div className="md:col-span-3">
                <p className="font-archivo text-sm leading-relaxed text-neutral-600">
                  {costEngineering.proof.text}
                </p>
              </div>
            </Reveal>

            <div className="mt-20 grid gap-12 md:grid-cols-12">
              <div className="md:col-span-6 md:col-start-1">
                <Reveal>
                  <p className="font-archivo text-lg leading-relaxed text-neutral-700">
                    {costEngineering.body}
                  </p>
                  <p className="mt-5 font-archivo leading-relaxed text-neutral-600">
                    {costEngineering.body2}
                  </p>
                  <p className="mt-5 font-archivo leading-relaxed text-neutral-600">
                    {costEngineering.partner}
                  </p>
                </Reveal>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <Reveal>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                    {costEngineering.includesIntro}
                  </p>
                  <ol className="mt-5 space-y-4">
                    {costEngineering.includes.map((p, i) => (
                      <li key={p} className="flex items-baseline gap-4">
                        <span className="font-archivo text-2xl font-black text-[color:var(--accent)]">
                          {i + 1}
                        </span>
                        <span className="font-archivo text-lg font-medium tracking-tight">
                          {p}
                        </span>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              </div>
            </div>

            <Reveal className="mt-20 border-t border-neutral-900 pt-12">
              <p className="max-w-3xl font-archivo text-2xl font-medium leading-snug tracking-tight text-neutral-700">
                {costEngineering.grounded}
              </p>
              <p className="mt-10 font-archivo text-3xl font-black leading-tight tracking-tight md:text-5xl">
                We do not negotiate emotionally.
                <br />
                <span className="text-[color:var(--accent)]">
                  We negotiate from scope logic.
                </span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* PSYCHOLOGY */}
        <section
          id="psychology"
          className="border-t border-neutral-900 px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Index n="04" label={psychology.eyebrow} />
            </Reveal>
            <div className="mt-14 grid gap-12 md:grid-cols-12">
              <div className="md:col-span-6">
                <Reveal>
                  <h2 className="font-archivo text-5xl font-black leading-none tracking-tight md:text-8xl">
                    We Speak
                    <br />
                    Contractor.
                  </h2>
                </Reveal>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <Reveal>
                  <p className="font-archivo text-lg leading-relaxed text-neutral-700">
                    {psychology.body}
                  </p>
                  <ul className="mt-6 divide-y divide-neutral-300">
                    {psychology.list.map((p) => (
                      <li key={p} className="py-3 font-archivo text-lg font-semibold tracking-tight">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 font-archivo text-xl font-bold leading-snug tracking-tight text-[color:var(--accent)]">
                    {psychology.closer}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* MARKET ENTRY */}
        <section
          id="market-entry"
          className="border-t border-neutral-900 px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Index n="05" label={marketEntry.eyebrow} />
            </Reveal>
            <div className="mt-14 grid gap-12 md:grid-cols-12">
              <div className="md:col-span-7">
                <Reveal>
                  <h2 className="font-archivo text-3xl font-black leading-tight tracking-tight md:text-5xl">
                    {marketEntry.heading}
                  </h2>
                  <p className="mt-8 max-w-2xl font-archivo text-lg leading-relaxed text-neutral-700">
                    {marketEntry.body}
                  </p>
                  <p className="mt-8 font-archivo text-xl font-bold tracking-tight">
                    {marketEntry.closer}
                  </p>
                </Reveal>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <Reveal as="ol">
                  <ol className="space-y-6">
                    {marketEntry.list.map((p, i) => (
                      <li key={p} className="border-b border-neutral-300 pb-4">
                        <span className="font-mono text-xs text-[color:var(--accent)]">
                          0{i + 1}
                        </span>
                        <p className="mt-2 font-archivo text-lg font-semibold tracking-tight">
                          {p}
                        </p>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ADAPTIVE REUSE */}
        <section
          id="adaptive-reuse"
          className="border-t border-neutral-900 px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Index n="06" label={adaptiveReuse.eyebrow} />
            </Reveal>
            <Reveal>
              <h2 className="mt-14 max-w-3xl font-archivo text-4xl font-black leading-none tracking-tight md:text-7xl">
                {adaptiveReuse.heading}
              </h2>
              <p className="mt-8 max-w-2xl font-archivo text-lg leading-relaxed text-neutral-700">
                {adaptiveReuse.body}
              </p>
            </Reveal>
            <div className="mt-16 grid gap-px border border-neutral-900 bg-neutral-900 md:grid-cols-3">
              {adaptiveReuse.cards.map((c, i) => (
                <Reveal key={c.title} className="bg-[#f7f6f3] p-8 md:p-10">
                  <div className="font-archivo text-7xl font-black leading-none tracking-tighter text-[color:var(--accent)]">
                    0{i + 1}
                  </div>
                  <h3 className="mt-8 font-archivo text-2xl font-black leading-tight tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mt-4 font-archivo leading-relaxed text-neutral-600">
                    {c.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SCALE */}
        <section
          id="deployment"
          className="border-t border-neutral-900 px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Index n="07" label={scale.eyebrow} />
            </Reveal>
            <div className="mt-14 grid gap-12 md:grid-cols-12">
              <div className="md:col-span-6">
                <Reveal>
                  <h2 className="font-archivo text-5xl font-black leading-none tracking-tight md:text-7xl">
                    Built for Repeat Deployment
                  </h2>
                </Reveal>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <Reveal>
                  <p className="font-archivo text-lg leading-relaxed text-neutral-700">
                    {scale.body}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {scale.list.map((p) => (
                      <li
                        key={p}
                        className="font-archivo text-xl font-semibold tracking-tight"
                      >
                        <span className="mr-3 text-[color:var(--accent)]">/</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 font-archivo text-2xl font-black leading-tight tracking-tight text-[color:var(--accent)]">
                    {scale.closer}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="border-t border-neutral-900 bg-neutral-900 px-6 py-24 text-[#f7f6f3] md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-16 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-neutral-500">
                  {contact.eyebrow}
                </p>
                <h2 className="mt-8 font-archivo text-6xl font-black leading-none tracking-tight md:text-8xl">
                  Schedule
                  <br />
                  <span className="text-[color:var(--accent)]">a Call.</span>
                </h2>
                <p className="mt-8 max-w-sm font-archivo text-lg leading-relaxed text-neutral-400">
                  {contact.body}
                </p>
                <a
                  href={`mailto:${brand.email}`}
                  className="mt-8 inline-block font-mono text-sm text-[color:var(--accent)] underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)]"
                >
                  {brand.email}
                </a>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <form onSubmit={form.submit} noValidate className="space-y-8">
                  {contact.fields
                    .filter((f) => f.type !== 'textarea')
                    .map((f) => (
                      <div key={f.name}>
                        <label
                          htmlFor={`d2-${f.name}`}
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500"
                        >
                          {f.label}
                          {f.required && <span className="text-[color:var(--accent)]"> *</span>}
                        </label>
                        <input
                          id={`d2-${f.name}`}
                          name={f.name}
                          type={f.type}
                          required={f.required}
                          value={form.state[f.name as keyof typeof form.state]}
                          onChange={form.update(f.name as keyof typeof form.state)}
                          className="mt-3 w-full border-0 border-b border-neutral-700 bg-transparent pb-3 font-archivo text-2xl font-medium tracking-tight text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-[color:var(--accent)]"
                        />
                      </div>
                    ))}
                  <div>
                    <label
                      htmlFor="d2-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500"
                    >
                      Message <span className="text-[color:var(--accent)]">*</span>
                    </label>
                    <textarea
                      id="d2-message"
                      name="message"
                      required
                      rows={3}
                      placeholder="Tell us about your project scope, timeline, or questions"
                      value={form.state.message}
                      onChange={form.update('message')}
                      className="mt-3 w-full resize-y border-0 border-b border-neutral-700 bg-transparent pb-3 font-archivo text-xl font-medium tracking-tight text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-[color:var(--accent)]"
                    />
                  </div>
                  <div className="flex items-center gap-6">
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-3 font-archivo text-2xl font-black tracking-tight text-white outline-none focus-visible:underline"
                    >
                      <span className="border-b-2 border-[color:var(--accent)] pb-1">
                        {contact.button}
                      </span>
                      <span className="text-[color:var(--accent)] transition-transform group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </button>
                    {form.sent && (
                      <span role="status" className="font-mono text-xs text-[color:var(--accent)]">
                        Opening mail client
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-neutral-900 px-6 pb-16 text-[#f7f6f3] md:px-12">
          <div className="mx-auto max-w-[1400px] border-t border-neutral-700 pt-16">
            <div className="font-archivo text-[13vw] font-black uppercase leading-none tracking-tighter md:text-[9rem]">
              Panfil<span className="text-[color:var(--accent)]">/</span>Growth
            </div>
            <p className="mt-8 max-w-md font-archivo text-neutral-400">{footer.line}</p>
            <div className="mt-16 grid gap-10 border-t border-neutral-700 pt-10 md:grid-cols-3">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  {footer.navigate.heading}
                </h4>
                <ul className="mt-4 space-y-2">
                  {footer.navigate.items.map((i) => (
                    <li key={i.href}>
                      <a
                        href={i.href}
                        className="font-archivo text-sm text-neutral-300 outline-none hover:text-white focus-visible:underline"
                      >
                        {i.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  {footer.services.heading}
                </h4>
                <ul className="mt-4 space-y-2">
                  {footer.services.items.map((i) => (
                    <li key={i} className="font-archivo text-sm text-neutral-300">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:text-right">
                <p className="font-mono text-[11px] text-neutral-500">{footer.copyright}</p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
