import { Link } from 'react-router-dom'
import { Mic } from 'lucide-react'
import { useEffect } from 'react'
import { useLang } from '../lib/i18n'
import { useData } from '../lib/data'
import { profile, socials } from '../data/seedData'
import { isSafeUrl } from '../lib/supabase'

function Frame({ code, title, text, children }: { code: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen grid place-items-center px-6 text-center">
      <div className="max-w-md">
        <Mic className="mx-auto mb-6 text-slate-400" size={28} strokeWidth={1.25} aria-hidden />
        <p className="text-8xl font-bold text-blue-500" style={{ textShadow: '0 0 48px rgba(59,130,246,.5)' }}>{code}</p>
        <h1 className="mt-4 text-2xl font-semibold">{title}</h1>
        <p className="mt-3 text-slate-400">{text}</p>
        <div className="mt-6">{children}</div>
      </div>
    </main>
  )
}

export function NotFound() {
  const { t } = useLang()
  useEffect(() => { document.title = '404' }, [])
  return (
    <Frame code="404" title={t('notFoundTitle')} text={t('notFoundText')}>
      <Link to="/" className="inline-block rounded-full bg-blue-600 px-6 py-3 hover:bg-blue-500">{t('backStage')}</Link>
    </Frame>
  )
}

export function Maintenance() {
  const { t, lang } = useLang()
  const { settings } = useData()
  useEffect(() => { document.title = t('maintTitle') }, [t])
  const msg = (lang === 'id' ? settings.msgId : settings.msgEn) || t('maintText')
  return (
    <Frame code="SOON" title={t('maintTitle')} text={msg}>
      <p className="text-sm text-slate-400">
        <a className="text-blue-400 underline" href={`mailto:${profile.email}`}>{profile.email}</a>
        {socials.filter((s) => s.visible && isSafeUrl(s.url)).map((s) => (
          <span key={s.name}> · <a className="text-blue-400 underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></span>
        ))}
      </p>
    </Frame>
  )
}
