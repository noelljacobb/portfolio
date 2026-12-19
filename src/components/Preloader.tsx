import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const start = { pathLength: 0 } as never
const draw = { pathLength: 1 } as never
const ease = [0.76, 0, 0.24, 1] as [number, number, number, number]

// Monogram N tergambar, lalu dua panel gelap terbuka seperti tirai panggung
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const a = setTimeout(() => setOpen(true), 1300)
    const b = setTimeout(onDone, 2300)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [onDone])
  return (
    <div className="pointer-events-none fixed inset-0 z-[100] flex" aria-hidden="true">
      <motion.div className="h-full w-1/2 bg-black" animate={{ x: open ? '-100%' : '0%' }} transition={{ duration: 0.8, ease }} />
      <motion.div className="h-full w-1/2 bg-black" animate={{ x: open ? '100%' : '0%' }} transition={{ duration: 0.8, ease }} />
      <div className="absolute inset-0 grid place-items-center">
        <motion.svg viewBox="0 0 60 70" className="w-12" animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.3 }}>
          <motion.path d="M8 62V8L52 62V8" fill="none" stroke="#3B82F6" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"
            initial={start} animate={draw} transition={{ duration: 1, ease: 'easeInOut' }} />
        </motion.svg>
      </div>
    </div>
  )
}
