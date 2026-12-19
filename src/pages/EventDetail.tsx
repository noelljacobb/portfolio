import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Copy } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { useData, sortEvents } from '../lib/data'
import { fmtDate } from '../lib/format'
import { NotFound } from './Status'

// Render teks polos secara aman: React meng-escape semua; tidak ada HTML mentah.
function Body({ text }: { text: string }) {
  return (
    <div className="space-y-4 text-slate-300 leading-relaxed">
      {text.split(/\n\s*\n/).map((block, i) => {
        const lines = block.split('\n')
        if (lines.every((l) => l.startsWith('- ')))
          return <ul key={i} className="list-disc space-y-1 pl-6">{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>
        return <p key={i}>{block}</p>
      })}
    </div>
  )
}

export default function EventDetail() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const { events, loading } = useData()
  const [copied, setCopied] = useState(false)
  const sorted = useMemo(() => sortEvents(events, 'desc'), [events])
  const idx = sorted.findIndex((e) => e.slug === slug)
  const ev = idx >= 0 ? sorted[idx] : undefined

  useEffect(() => { if (ev) document.title = `${ev.title} — ${ev.role}`; window.scrollTo(0, 0) }, [ev])

  if (loading) return <div className="mx-auto max-w-3xl px-6 py-24"><div className="skeleton h-64 rounded-xl" /></div>
  if (!ev) return <NotFound />

  const newer = sorted[idx - 1]
  const older = sorted[idx + 1]
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* abaikan */ }
  }
  const meta: [string, string][] = [
    [t('role'), ev.role], [t('level'), ev.level],
    [t('date'), ev.ongoing ? t('present') : fmtDate(ev.date, lang)],
    [t('venue'), ev.location], [t('organizer'), ev.organizer],
  ]

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex items-center justify-between text-sm">
        <Link to="/" className="text-blue-400 hover:underline">{t('back')}</Link>
        <button onClick={copy} className="flex items-center gap-1.5 text-slate-300 hover:text-white">
          {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? t('copied') : t('copy')}
        </button>
      </div>
      <h1 className="mt-8 text-4xl font-bold leading-tight">{ev.title} — {ev.role}</h1>
      <p className="mt-3 text-slate-400">{ev.summary[lang]}</p>
      <div className="mt-8 aspect-video rounded-xl bg-gradient-to-br from-blue-900 to-[#0C1222]" role="img" aria-label={ev.title} />
      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-3">
        {meta.filter(([, v]) => v).map(([k, v]) => (
          <div key={k}><dt className="text-slate-400">{k}</dt><dd className="font-medium">{v}</dd></div>
        ))}
      </dl>
      <div className="mt-10"><Body text={ev.body[lang]} /></div>
      <div className="mt-16 flex justify-between text-sm">
        {older ? <Link to={`/events/${older.slug}`} className="text-blue-400 hover:underline">{t('prev')}</Link> : <span />}
        {newer ? <Link to={`/events/${newer.slug}`} className="text-blue-400 hover:underline">{t('next')}</Link> : <span />}
      </div>
    </main>
  )
}
