import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { useData } from '../lib/data'
import { ADMIN_EMAIL, supabase } from '../lib/supabase'

export default function Admin() {
  const { t } = useLang()
  const { settings, reload } = useData()
  const [email, setEmail] = useState<string | null | undefined>(undefined)
  const [denied, setDenied] = useState(false)
  const [maint, setMaint] = useState(false)
  const [msgEn, setMsgEn] = useState('')
  const [msgId, setMsgId] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => { document.title = 'Admin' }, [])
  useEffect(() => { setMaint(settings.maintenance); setMsgEn(settings.msgEn); setMsgId(settings.msgId) }, [settings])

  useEffect(() => {
    const sb = supabase
    if (!sb) { setEmail(null); return }
    const check = (e?: string | null) => {
      if (e && e.toLowerCase() !== ADMIN_EMAIL) {
        setDenied(true); setEmail(null)
        setTimeout(() => { void sb.auth.signOut() }, 0)
      } else setEmail(e ?? null)
    }
    sb.auth.getSession().then(({ data }) => check(data.session?.user.email))
    const { data: sub } = sb.auth.onAuthStateChange((_ev, s) => check(s?.user.email))
    return () => sub.subscription.unsubscribe()
  }, [])

  const signIn = () => {
    void supabase?.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + window.location.pathname + '#/admin' } })
  }
  const save = async () => {
    if (!supabase) return
    const { error } = await supabase.from('site_settings').upsert({ id: 1, maintenance_mode: maint, message_en: msgEn.slice(0, 500), message_id: msgId.slice(0, 500), updated_at: new Date().toISOString() })
    setStatus(error ? error.message : t('saved'))
    if (!error) reload()
  }

  const input = 'mt-1 w-full rounded-md bg-[#0C1222] p-2 text-white'
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <Link to="/" className="text-sm text-blue-400 hover:underline">← {t('home')}</Link>
      <h1 className="mt-6 text-3xl font-semibold">{t('adminTitle')}</h1>
      {!supabase && <p className="mt-6 text-amber-400">{t('noBackend')}</p>}
      {denied && <p role="alert" className="mt-6 text-red-400">{t('denied')}</p>}
      {supabase && email === undefined && <div className="skeleton mt-6 h-12 rounded-md" />}
      {supabase && email === null && (
        <button onClick={signIn} className="mt-6 rounded-full bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500">{t('signIn')}</button>
      )}
      {supabase && email && (
        <div className="mt-6 space-y-5">
          <p className="text-sm text-slate-400">{email}</p>
          <label className="flex items-center gap-3"><input type="checkbox" checked={maint} onChange={(e) => setMaint(e.target.checked)} className="h-5 w-5" />{t('maintMode')}</label>
          <label className="block text-sm">{t('msgEn')}<textarea maxLength={500} value={msgEn} onChange={(e) => setMsgEn(e.target.value)} className={input} /></label>
          <label className="block text-sm">{t('msgId')}<textarea maxLength={500} value={msgId} onChange={(e) => setMsgId(e.target.value)} className={input} /></label>
          <div className="flex items-center gap-4">
            <button onClick={save} className="rounded-full bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500">{t('save')}</button>
            <button onClick={() => void supabase?.auth.signOut()} className="text-slate-300 underline">{t('signOut')}</button>
            <span className="text-sm text-slate-400" role="status">{status}</span>
          </div>
        </div>
      )}
    </main>
  )
}
