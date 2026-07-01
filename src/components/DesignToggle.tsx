import { useEffect, useRef } from 'react'

export type DesignId = 1 | 2 | 3

const OPTIONS: { id: DesignId; label: string; num: string }[] = [
  { id: 1, label: 'Institutional', num: '1' },
  { id: 2, label: 'Minimal', num: '2' },
  { id: 3, label: 'Human', num: '3' },
]

type Props = {
  value: DesignId
  onChange: (id: DesignId) => void
}

/**
 * Fixed bottom-right segmented control to switch designs live.
 * Keyboard accessible: arrow keys move between options, it is a proper rad/tab
 * style listbox using a radiogroup role. Sits above all content.
 */
export default function DesignToggle({ value, onChange }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const idx = OPTIONS.findIndex((o) => o.id === value)
    // keep DOM focus in sync only if the toggle already had focus
    const active = document.activeElement
    if (active && refs.current.includes(active as HTMLButtonElement)) {
      refs.current[idx]?.focus()
    }
  }, [value])

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      const next = (index + 1) % OPTIONS.length
      onChange(OPTIONS[next].id)
      refs.current[next]?.focus()
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = (index - 1 + OPTIONS.length) % OPTIONS.length
      onChange(OPTIONS[prev].id)
      refs.current[prev]?.focus()
    }
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-[9999] print:hidden"
      style={{ colorScheme: 'light' }}
    >
      <div
        role="radiogroup"
        aria-label="Choose a design direction"
        className="flex items-center gap-1 rounded-full border border-white/15 bg-neutral-900/90 p-1 shadow-2xl backdrop-blur-md ring-1 ring-black/20"
      >
        <span className="pl-2 pr-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400 select-none hidden sm:inline">
          Design
        </span>
        {OPTIONS.map((opt, i) => {
          const selected = opt.id === value
          return (
            <button
              key={opt.id}
              ref={(el) => (refs.current[i] = el)}
              role="radio"
              aria-checked={selected}
              aria-label={`Design ${opt.num}: ${opt.label}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(opt.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={[
                'relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 outline-none',
                'focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900',
                selected
                  ? 'bg-white text-neutral-900 shadow'
                  : 'text-neutral-300 hover:text-white hover:bg-white/10',
              ].join(' ')}
            >
              <span className="hidden sm:inline">{opt.label}</span>
              <span className="sm:hidden">{opt.num}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
