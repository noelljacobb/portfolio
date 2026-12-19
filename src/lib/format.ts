import { Lang } from './i18n'
export const fmtDate = (iso: string, lang: Lang) =>
  new Date(iso + 'T00:00:00').toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })
