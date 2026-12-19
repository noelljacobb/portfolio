import { useEffect } from 'react'
import { motion } from 'framer-motion'

const C = ['#3B82F6', '#2DD4BF', '#E2E8F0', '#EF4444']
const anim = { pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] } as never
const base = { fill: 'none', strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const tr = (i: number) => ({ duration: 1.6, delay: i * 0.18, repeat: 1, times: [0, 0.45, 0.75, 1], ease: 'easeInOut' as const })

export default function Preloader({ onDone }: { onDone: () => void }) {
  useEffect(() => { const id = setTimeout(onDone, 3800); return () => clearTimeout(id) }, [onDone])
  return (
    <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-black" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} aria-hidden>
      <svg viewBox="0 0 280 90" className="w-64 sm:w-80" style={{ filter: 'drop-shadow(0 0 6px rgba(59,130,246,.45))' }}>
        <motion.path d="M10 80V10L50 80V10" stroke={C[0]} {...base} animate={anim} transition={tr(0)} />
        <motion.ellipse cx="105" cy="45" rx="26" ry="35" stroke={C[1]} {...base} animate={anim} transition={tr(1)} />
        <motion.path d="M200 10H165V80H200M165 45H193" stroke={C[2]} {...base} animate={anim} transition={tr(2)} />
        <motion.path d="M225 10V80H262" stroke={C[3]} {...base} animate={anim} transition={tr(3)} />
      </svg>
    </motion.div>
  )
}
