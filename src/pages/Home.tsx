import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { useData, sortEvents } from '../lib/data'
import { fmtDate } from '../lib/format'
import { Cat, Level, profile, socials } from '../data/seedData'
import { isSafeUrl } from '../lib/supabase'

type CatFilter = 'All' | 'MCMod' | 'Committee'
const levels: ('All' | Level)[] = ['All', 'International', 'National', 'Regional', 'Campus']

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Home() {
  const { t, lang, setLang } = useLang()
  const { events, loading } = useData()
  const [tab, setTab] = useState<CatFilter>('All')
  const [lvl, setLvl] = useState<'All' | Level>('All')
  const [order, setOrder] = useState<'desc' | 'asc'>('desc')

  useEffect(() => { document.title = `${profile.name} — ${profile.roles}` }, [])

  const list = useMemo(() => sortEvents(events.filter((e) => {
    const okTab = tab === 'All' || (tab === 'Committee' ? e.category === 'Committee' : e.category !== 'Committee')
    return okTab && (lvl === 'All' || e.level === lvl)
  }), order), [events, tab, lvl, order])

  const count = (c: Cat) => events.filter((e) => e.category === c).length
  const stats = [
    [events.length, t('statTotal')], [count('MC'), t('statMC')], [count('Moderator'), t('statMod')], [count('Committee'), t('statCom')],
  ] as const
  const tabs: [CatFilter, string][] = [['All', t('all')], ['MCMod', t('mcMod')], ['Committee', t('committee')]]
  const visibleSocials = socials.filter((s) => s.visible && isSafeUrl(s.url))

  return (
    <div>
      <nav className="fixed top-4 left-1/2 z-40 -translate-x-1/2 flex items-center gap-1 rounded-full border border-white/10 bg-[#0C1222]/70 px-3 py-2 backdrop-blur-md text-sm">
        {([['home', t('home')], ['about', t('about')], ['portfolio', t('portfolio')], ['contact', t('contact')]] as const).map(([id, label]) => (
          <button key={id} onClick={() => go(id)} className="rounded-full px-3 py-1.5 text-slate-300 hover:text-white">{label}</button>
        ))}
        <span className="mx-1 h-4 w-px bg-white/15" />
        <button onClick={() => setLang(lang === 'en' ? 'id' : 'en')} aria-label="Toggle language" className="rounded-full px-2 py-1.5 text-slate-300 hover:text-white">
          <span className={lang === 'en' ? 'text-white font-semibold' : ''}>EN</span> | <span className={lang === 'id' ? 'text-white font-semibold' : ''}>ID</span>
        </button>
      </nav>

      <section id="home" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
        style={{ background: 'radial-gradient(ellipse at 50% 110%, #0f3a4a 0%, #0C1222 45%, #060913 80%)' }}>
        <h1 className="text-[clamp(2.5rem,10vw,8rem)] font-extrabold leading-[0.95] tracking-tight">WELCOME TO MY<br />PORTFOLIO</h1>
        <p className="mt-6 text-slate-400">{profile.roles}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <motion.button whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            onClick={() => go('contact')} className="rounded-full bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500">{t('book')}</motion.button>
          <motion.button whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            onClick={() => go('portfolio')} className="rounded-full border border-white/20 px-6 py-3 hover:bg-white/5">{t('explore')}</motion.button>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-3xl font-semibold">{t('aboutTitle')}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-slate-400">{t('hi')}</p>
            <p className="text-4xl font-bold text-blue-400">{profile.name}</p>
            <button onClick={() => go('contact')} className="mt-6 rounded-full bg-blue-600 px-5 py-2.5 hover:bg-blue-500">{t('getInTouch')}</button>
          </div>
          <div>
            <p className="text-slate-300 leading-relaxed">{t('bio')}</p>
            <button onClick={() => go('portfolio')} className="mt-6 text-blue-400 underline underline-offset-4">{t('viewPortfolio')}</button>
          </div>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map(([n, label]) => (
            <div key={label}><dd className="text-5xl font-bold">{n}</dd><dt className="mt-1 text-sm text-slate-400">{label}</dt></div>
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
                <span className={tab === k ? 'text-white' : 'text-slate-400'}>{label}</span>
              </button>
            ))}
          </div>
          <label className="text-sm text-slate-400">{t('level')}{' '}
            <select value={lvl} onChange={(e) => setLvl(e.target.value as 'All' | Level)} className="rounded-md bg-[#0C1222] px-2 py-1 text-white">
              {levels.map((l) => <option key={l} value={l}>{l === 'All' ? t('all') : l}</option>)}
            </select>
          </label>
          <select aria-label="Sort" value={order} onChange={(e) => setOrder(e.target.value as 'desc' | 'asc')} className="rounded-md bg-[#0C1222] px-2 py-1 text-sm text-white">
            <option value="desc">{t('newest')}</option><option value="asc">{t('oldest')}</option>
          </select>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading && [0, 1, 2].map((i) => <div key={i} className="skeleton h-72 rounded-xl" />)}
          <AnimatePresence>
            {!loading && list.map((e) => (
              <motion.div key={e.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}>
                <Link to={`/events/${e.slug}`} className="group block overflow-hidden rounded-xl bg-[#0C1222] transition-transform hover:-translate-y-1">
                  <div className="aspect-video overflow-hidden bg-gradient-to-br from-blue-900 to-[#0C1222]" role="img" aria-label={e.title}>
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]" style={{ background: 'radial-gradient(circle at 70% 30%, rgba(59,130,246,.35), transparent 60%)' }} />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className={e.level === 'International' ? 'rounded-full bg-amber-500/15 px-2 py-0.5 text-amber-400' : 'rounded-full bg-blue-500/15 px-2 py-0.5 text-blue-300'}>{e.level}</span>
                      <span className="text-slate-400">{e.ongoing ? t('present') : fmtDate(e.date, lang)}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">{e.title}</h3>
                    <p className="text-sm text-blue-400">{e.role}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400"><MapPin size={12} />{e.location}</p>
                    <p className="mt-3 text-sm text-slate-300">{e.summary[lang]}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {!loading && list.length === 0 && <p className="mt-8 text-slate-400">{t('empty')}</p>}
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-3xl font-semibold">{t('contactTitle')}</h2>
        <p className="mt-4 text-slate-400">{profile.city}</p>
        <a href={`mailto:${profile.email}`} className="mt-2 inline-block text-blue-400 underline underline-offset-4">{profile.email}</a>
        <ul className="mt-6 flex flex-wrap gap-6">
          {visibleSocials.map((s) => (
            <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">{s.name}</a></li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {profile.name}. {t('rights')}. <Link to="/admin" aria-label="Admin" className="ml-2 opacity-40 hover:opacity-100">·</Link>
      </footer>

      <button onClick={() => go('contact')} className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium shadow-lg md:hidden">{t('book')}</button>
    </div>
  )
}
