import { useEffect, useRef, useState } from 'react'
import { brand } from './content'

// IntersectionObserver based scroll reveal that respects reduced motion.
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      el.classList.add('reveal-in')
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

export type ContactState = {
  name: string
  email: string
  phone: string
  company: string
  message: string
}

export const emptyContact: ContactState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
}

// Builds a mailto link so the stub form is functional without a backend.
export function buildMailto(state: ContactState) {
  const subject = `Build Strategy Inquiry from ${state.name || 'Website Visitor'}`
  const bodyLines = [
    `Name: ${state.name}`,
    `Email: ${state.email}`,
    `Phone: ${state.phone}`,
    `Company: ${state.company}`,
    '',
    'Message:',
    state.message,
  ]
  return `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    bodyLines.join('\n'),
  )}`
}

// Shared contact form controller used independently by each design's own markup.
export function useContactForm() {
  const [state, setState] = useState<ContactState>(emptyContact)
  const [sent, setSent] = useState(false)

  const update = (field: keyof ContactState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setState((s) => ({ ...s, [field]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // Stub behavior: open the user's mail client with a prefilled message.
    window.location.href = buildMailto(state)
    setSent(true)
  }

  return { state, update, submit, sent }
}
