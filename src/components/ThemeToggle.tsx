import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

type Theme = 'dark' | 'light'
const apply = (t: Theme) => { document.documentElement.dataset.theme = t }

export function initTheme() {
  let t: Theme = 'dark'
  try {
    const s = localStorage.getItem('theme')
    t = s === 'light' || s === 'dark' ? s : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  } catch { /* abaikan */ }
  apply(t)
}

export default function ThemeToggle() {
  const [t, setT] = useState<Theme>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
  const toggle = () => {
    const n: Theme = t === 'dark' ? 'light' : 'dark'
    setT(n); apply(n)
    try { localStorage.setItem('theme', n) } catch { /* abaikan */ }
  }
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="grid h-8 w-8 place-items-center rounded-full text-soft hover:text-fg">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={t} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}>
          {t === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
