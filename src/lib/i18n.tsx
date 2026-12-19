import { createContext, useContext, useState, ReactNode } from 'react'

export type Lang = 'en' | 'id'

const en = {
  home: 'Home', about: 'About', portfolio: 'Portfolio', contact: 'Contact',
  book: 'Book / Inquire', heroLine: 'I keep the room on time and the energy right.', work: 'Projects & Work', explore: 'Explore Portfolio', aboutTitle: 'About Me', hi: "Hi, I'm",
  bio: 'I host stages, moderate conversations, and organize events from Semarang. I keep the room on time and the energy right.',
  getInTouch: 'Get in Touch', viewPortfolio: 'View Portfolio',
  statTotal: 'Total Projects & Events', statMC: 'MC Engagements', statMod: 'Moderator Sessions', statCom: 'Committee Roles',
  all: 'All', mcMod: 'MC & Moderator', committee: 'Committee',
  newest: 'Newest First', oldest: 'Oldest First', level: 'Level',
  present: 'Present', back: '← Back to Portfolio', prev: '← Previous Event', next: 'Next Event →',
  role: 'Role', date: 'Date', venue: 'Venue', organizer: 'Organizer', copy: 'Copy link', copied: 'Copied',
  contactTitle: 'Find me', empty: 'No events match these filters', loading: 'Loading',
  notFoundTitle: 'Off the rundown', notFoundText: "The page you are looking for has moved, been removed, or isn't on tonight's cue sheet. Let's get you back to the main stage.",
  backStage: '← Back to Main Stage', maintTitle: 'Soundcheck in progress',
  maintText: 'The site is getting a quick update. Please check back soon.',
  adminTitle: 'Admin', signIn: 'Sign in with Google', denied: 'Access denied — unauthorized Google account',
  signOut: 'Sign out', maintMode: 'Maintenance Mode', msgEn: 'Message (EN)', msgId: 'Message (ID)', save: 'Save changes', saved: 'Saved',
  noBackend: 'Supabase is not configured yet. Fill in your .env file first.', rights: 'All rights reserved',
}
const id: Record<keyof typeof en, string> = {
  home: 'Beranda', about: 'Tentang', portfolio: 'Portofolio', contact: 'Kontak',
  book: 'Pesan / Tanya', heroLine: 'Saya jaga acara tetap tepat waktu dan energinya pas.', work: 'Proyek & Pekerjaan', explore: 'Lihat Portofolio', aboutTitle: 'Tentang Saya', hi: 'Halo, saya',
  bio: 'Saya memandu panggung, memoderatori diskusi, dan menyelenggarakan acara dari Semarang. Saya jaga acara tetap tepat waktu dan energinya pas.',
  getInTouch: 'Hubungi Saya', viewPortfolio: 'Lihat Portofolio',
  statTotal: 'Total Proyek & Acara', statMC: 'Tugas MC', statMod: 'Sesi Moderator', statCom: 'Peran Panitia',
  all: 'Semua', mcMod: 'MC & Moderator', committee: 'Panitia',
  newest: 'Terbaru', oldest: 'Terlama', level: 'Level',
  present: 'Sekarang', back: '← Kembali ke Portofolio', prev: '← Acara Sebelumnya', next: 'Acara Berikutnya →',
  role: 'Peran', date: 'Tanggal', venue: 'Lokasi', organizer: 'Penyelenggara', copy: 'Salin tautan', copied: 'Tersalin',
  contactTitle: 'Temui saya', empty: 'Tidak ada acara yang cocok', loading: 'Memuat',
  notFoundTitle: 'Keluar dari rundown', notFoundText: 'Halaman yang kamu cari sudah pindah, dihapus, atau tidak ada di cue sheet malam ini. Yuk kembali ke panggung utama.',
  backStage: '← Kembali ke Panggung Utama', maintTitle: 'Sedang persiapan panggung',
  maintText: 'Situs sedang diperbarui sebentar. Silakan kembali lagi nanti.',
  adminTitle: 'Admin', signIn: 'Masuk dengan Google', denied: 'Akses ditolak — akun Google tidak diizinkan',
  signOut: 'Keluar', maintMode: 'Mode Maintenance', msgEn: 'Pesan (EN)', msgId: 'Pesan (ID)', save: 'Simpan perubahan', saved: 'Tersimpan',
  noBackend: 'Supabase belum dikonfigurasi. Isi file .env terlebih dahulu.', rights: 'Hak cipta dilindungi',
}
const dict = { en, id }
export type Key = keyof typeof en

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }
const LangCtx = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: (k) => en[k] })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setL] = useState<Lang>(() => {
    try { return localStorage.getItem('preferred_lang') === 'id' ? 'id' : 'en' } catch { return 'en' }
  })
  const setLang = (l: Lang) => {
    setL(l)
    try { localStorage.setItem('preferred_lang', l) } catch { /* abaikan */ }
    document.documentElement.lang = l
  }
  return <LangCtx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</LangCtx.Provider>
}
export const useLang = () => useContext(LangCtx)
