import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import ThemeToggle from '../components/ThemeToggle'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { useData, sortEvents } from '../lib/data'
import { fmtDate } from '../lib/format'
import { Cat, Level, profile, socials } from '../data/seedData'
import { isSafeUrl } from '../lib/supabase'

type CatFilter = 'All' | 'MCMod' | 'Committee' | 'Work'
const levels: ('All' | Level)[] = ['All', 'International', 'National', 'Regional', 'Campus']

gsap.registerPlugin(ScrollTrigger)
let lenisRef: Lenis | null = null
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const go = (id: string) => {
  if (lenisRef) lenisRef.scrollTo('#' + id)
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
const trees = Array.from({ length: 24 }, (_, i) => `L${i * 60 + 30} ${90 + (i % 3) * 14} L${i * 60 + 60} 150`).join(' ')

export default function Home() {
  const { t, lang, setLang } = useLang()
  const { events, loading } = useData()
  const [tab, setTab] = useState<CatFilter>('All')
  const [lvl, setLvl] = useState<'All' | Level>('All')
  const [order, setOrder] = useState<'desc' | 'asc'>('desc')

  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState('home')
  useEffect(() => { document.title = `${profile.name} — Portfolio` }, [])
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    ;['home', 'about', 'portfolio', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (reduced()) return
    const l = new Lenis()
    lenisRef = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => l.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); lenisRef = null }
  }, [])
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      const st = { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.p-bg', { yPercent: 12, ease: 'none', scrollTrigger: st })
      gsap.to('.p-text', { yPercent: -35, ease: 'none', scrollTrigger: st })
      gsap.to('.p-fg', { yPercent: 25, ease: 'none', scrollTrigger: st })
    }, root)
    return () => ctx.revert()
  }, [])

  const list = useMemo(() => sortEvents(events.filter((e) => {
    const okTab = tab === 'All' || (tab === 'Committee' ? e.category === 'Committee' : tab === 'Work' ? e.category === 'Project' : e.category === 'MC' || e.category === 'Moderator')
    return okTab && (lvl === 'All' || e.level === lvl)
  }), order), [events, tab, lvl, order])

  const count = (c: Cat) => events.filter((e) => e.category === c).length
  const stats = [
    [events.length, t('statTotal')], [count('MC'), t('statMC')], [count('Moderator'), t('statMod')], [count('Committee'), t('statCom')],
  ] as const
  const tabs: [CatFilter, string][] = [['All', t('all')], ['MCMod', t('mcMod')], ['Committee', t('committee')], ...(events.some((e) => e.category === 'Project') ? [['Work', t('work')] as [CatFilter, string]] : [])]
  const visibleSocials = socials.filter((s) => s.visible && isSafeUrl(s.url))

  return (
    <div ref={root}>
      <nav className="fixed top-4 left-1/2 z-40 -translate-x-1/2 flex items-center gap-1 rounded-full border border-line bg-surface/70 px-3 py-2 backdrop-blur-md text-sm">
        {([['home', t('home')], ['about', t('about')], ['portfolio', t('portfolio')], ['contact', t('contact')]] as const).map(([id, label]) => (
          <button key={id} onClick={() => go(id)} className="relative rounded-full px-3 py-1.5 text-soft hover:text-fg">
            {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-fg/10" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
            <span className="relative">{label}</span>
          </button>
        ))}
        <span className="mx-1 h-4 w-px bg-line" />
        <button onClick={() => setLang(lang === 'en' ? 'id' : 'en')} aria-label="Toggle language" className="rounded-full px-2 py-1.5 text-soft hover:text-fg">
          <span className={lang === 'en' ? 'text-fg font-semibold' : ''}>EN</span> | <span className={lang === 'id' ? 'text-fg font-semibold' : ''}>ID</span>
        </button>
        <ThemeToggle />
      </nav>

      <section id="home" className="relative h-[100svh] min-h-[600px] overflow-hidden">
        <div className="p-bg absolute inset-x-0 -top-[10%] h-[120%]" style={{ background: 'var(--sky)' }}>
          <svg className="absolute bottom-0 h-[55%] w-full" viewBox="0 0 1440 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 500V300L180 180 340 290 560 120 780 280 980 160 1200 300 1440 200V500Z" fill="var(--m1)" />
            <path d="M0 500V380L220 270 460 380 700 250 940 380 1180 290 1440 390V500Z" fill="var(--m2)" />
          </svg>
        </div>
        <div className="p-text absolute inset-x-0 top-[17%] px-6 text-center">
          <p className="text-sm text-muted md:text-base">{profile.roles}</p>
          <h1 className="mt-3 text-[clamp(2.4rem,8.5vw,7rem)] font-extrabold leading-[0.95] tracking-tight">NOEL JACOB<br />OTTLEY</h1>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex justify-center">
          <img src={`${import.meta.env.BASE_URL}img/noel-hero.webp`} width={679} height={1400} fetchPriority="high"
            alt="Noel Jacob Ottley in a dark suit holding a program booklet" className="p-photo h-[68svh] w-auto max-w-none drop-shadow-2xl md:h-[78svh]" />
        </div>
        <svg className="p-fg pointer-events-none absolute bottom-0 h-[16%] w-full" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
          <path d={`M0 200V150 ${trees} V200Z`} fill="var(--m3)" />
        </svg>
        <div className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-4 px-6 text-center md:bottom-14 md:left-12 md:right-auto md:max-w-xs md:items-start md:text-left">
          <p className="hidden text-soft md:block">{t('heroLine')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <motion.button whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              onClick={() => go('contact')} className="rounded-full bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500">{t('book')}</motion.button>
            <motion.button whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              onClick={() => go('portfolio')} className="hidden rounded-full border border-fg/20 bg-surface/50 px-6 py-3 backdrop-blur-sm hover:bg-fg/5 sm:block">{t('explore')}</motion.button>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-3xl font-semibold">{t('aboutTitle')}</h2>
        <div className="mt-10 grid items-center gap-10 md:grid-cols-3">
          <div>
            <p className="text-muted">{t('hi')}</p>
            <p className="text-4xl font-bold text-blue-400">{profile.name}</p>
            <button onClick={() => go('contact')} className="mt-6 rounded-full bg-blue-600 px-5 py-2.5 hover:bg-blue-500">{t('getInTouch')}</button>
          </div>
          <img src={`${import.meta.env.BASE_URL}img/noel-about.webp`} width={890} height={1100} loading="lazy" alt="Noel Jacob Ottley wearing a Best Talent sash" className="mx-auto aspect-[4/5] w-56 rounded-2xl object-cover object-top ring-1 ring-blue-500/30 md:w-full md:max-w-xs" />
          <div>
            <p className="text-soft leading-relaxed">{t('bio')}</p>
            <button onClick={() => go('portfolio')} className="mt-6 text-blue-400 underline underline-offset-4">{t('viewPortfolio')}</button>
          </div>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map(([n, label]) => (
            <div key={label}><dd className="text-5xl font-bold">{n}</dd><dt className="mt-1 text-sm text-muted">{label}</dt></div>
          ))}
        </dl>
      </section>

      <section id="portfolio" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-semibold">{t('portfolio')}</h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex gap-1" role="tablist">
            {tabs.map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="relative px-3 py-2 text-sm">
                {tab === k && <motion.span layoutId="tab-underline" className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-blue-500" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className={tab === k ? 'text-fg' : 'text-muted'}>{label}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-4 text-sm" role="tablist" aria-label={t('level')}>
            {levels.map((l) => (
              <button key={l} role="tab" aria-selected={lvl === l} onClick={() => setLvl(l)} className="relative py-1.5">
                {lvl === l && <motion.span layoutId="lvl-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-blue-500" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className={lvl === l ? 'text-fg' : 'text-muted hover:text-soft'}>{l === 'All' ? t('all') : l}</span>
              </button>
            ))}
          </div>
          <div className="flex rounded-full bg-fg/5 p-1 text-sm" role="group" aria-label="Sort">
            {(['desc', 'asc'] as const).map((o) => (
              <button key={o} onClick={() => setOrder(o)} aria-pressed={order === o} className="relative rounded-full px-3 py-1">
                {order === o && <motion.span layoutId="sort-pill" className="absolute inset-0 rounded-full bg-blue-600" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className={'relative ' + (order === o ? 'text-white' : 'text-muted')}>{o === 'desc' ? t('newest') : t('oldest')}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading && [0, 1, 2].map((i) => <div key={i} className="skeleton h-72 rounded-xl" />)}
          <AnimatePresence>
            {!loading && list.map((e) => (
              <motion.div key={e.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}>
                <Link to={`/events/${e.slug}`} className="group block overflow-hidden rounded-xl bg-surface transition-transform hover:-translate-y-1">
                  <div className="aspect-video overflow-hidden bg-gradient-to-br from-blue-500/30 to-surface" role="img" aria-label={e.title}>
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]" style={{ background: 'radial-gradient(circle at 70% 30%, rgba(59,130,246,.35), transparent 60%)' }} />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className={e.level === 'International' ? 'rounded-full bg-amber-500/15 px-2 py-0.5 text-amber-400' : 'rounded-full bg-blue-500/15 px-2 py-0.5 text-blue-300'}>{e.level}</span>
                      <span className="text-muted">{e.ongoing ? t('present') : fmtDate(e.date, lang)}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">{e.title}</h3>
                    <p className="text-sm text-blue-400">{e.role}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin size={12} />{e.location}</p>
                    <p className="mt-3 text-sm text-soft">{e.summary[lang]}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {!loading && list.length === 0 && <p className="mt-8 text-muted">{t('empty')}</p>}
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-3xl font-semibold">{t('contactTitle')}</h2>
        <p className="mt-4 text-muted">{profile.city}</p>
        <a href={`mailto:${profile.email}`} className="mt-2 inline-block text-blue-400 underline underline-offset-4">{profile.email}</a>
        <ul className="mt-6 flex flex-wrap gap-6">
          {visibleSocials.map((s) => (
            <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-soft hover:text-fg">{s.name}</a></li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-line px-6 py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}. {t('rights')}. <Link to="/admin" aria-label="Admin" className="ml-2 opacity-40 hover:opacity-100">·</Link>
      </footer>

      <button onClick={() => go('contact')} className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium shadow-lg md:hidden">{t('book')}</button>
    </div>
  )
}
