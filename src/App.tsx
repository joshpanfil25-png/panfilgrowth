import { useEffect, useState } from 'react'
import DesignToggle, { type DesignId } from './components/DesignToggle'
import Design1 from './designs/Design1'
import Design2 from './designs/Design2'
import Design3 from './designs/Design3'

const STORAGE_KEY = 'panfil-growth:design'

function readInitial(): DesignId {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const n = raw ? parseInt(raw, 10) : NaN
    if (n === 1 || n === 2 || n === 3) return n
  } catch {
    // ignore storage access errors
  }
  return 1
}

export default function App() {
  const [design, setDesign] = useState<DesignId>(readInitial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(design))
    } catch {
      // ignore storage access errors
    }
    // reset scroll position when switching so each design starts at its hero
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [design])

  return (
    <>
      {design === 1 && <Design1 />}
      {design === 2 && <Design2 />}
      {design === 3 && <Design3 />}
      <DesignToggle value={design} onChange={setDesign} />
    </>
  )
}
