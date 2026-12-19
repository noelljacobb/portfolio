export type Cat = 'MC' | 'Moderator' | 'Committee' | 'Project'
export type Level = 'International' | 'National' | 'Regional' | 'Campus'
export interface EventItem {
  slug: string; title: string; role: string; category: Cat; level: Level
  date: string; endDate?: string | null; ongoing: boolean
  location: string; organizer: string
  summary: { en: string; id: string }
  body: { en: string; id: string }
}
export interface Settings { maintenance: boolean; msgEn: string; msgId: string }

export const seedSettings: Settings = { maintenance: false, msgEn: '', msgId: '' }

export const profile = {
  name: 'Noel Jacob Ottley',
  city: 'Semarang, Indonesia',
  email: 'noelljacobb@gmail.com',
  roles: 'Master of Ceremonies · Moderator · Event Organizer',
}

// Ganti URL ini dengan akun asli kamu
export const socials = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/', visible: true },
  { name: 'Instagram', url: 'https://www.instagram.com/', visible: true },
  { name: 'TikTok', url: 'https://www.tiktok.com/', visible: true },
]

export const seedEvents: EventItem[] = [
  {
    slug: 'global-youth-leadership-summit-2026', title: 'Global Youth Leadership Summit 2026',
    role: 'Master of Ceremonies', category: 'MC', level: 'International',
    date: '2026-03-14', ongoing: false, location: 'Jakarta, Indonesia', organizer: 'Sample Organizer',
    summary: { en: 'Hosted a two-day bilingual summit with delegates from 12 countries.', id: 'Memandu summit dua hari dwibahasa dengan delegasi dari 12 negara.' },
    body: {
      en: 'A sample recap. Replace this with the real story of the event.\n\n- Hosted the opening and closing ceremonies\n- Kept the rundown on time across two days\n- Introduced keynote speakers in English and Indonesian',
      id: 'Contoh berita acara. Ganti dengan cerita asli acara.\n\n- Memandu pembukaan dan penutupan\n- Menjaga rundown tetap tepat waktu selama dua hari\n- Memperkenalkan pembicara utama dalam bahasa Inggris dan Indonesia',
    },
  },
  {
    slug: 'national-business-forum-2025', title: 'National Business Forum 2025',
    role: 'Panel Moderator', category: 'Moderator', level: 'National',
    date: '2025-11-02', ongoing: false, location: 'Semarang, Indonesia', organizer: 'Sample Organizer',
    summary: { en: 'Moderated a three-speaker panel on young entrepreneurs.', id: 'Memoderatori panel tiga pembicara tentang wirausaha muda.' },
    body: { en: 'A sample recap for a moderated panel.\n\n- Prepared guiding questions with each speaker\n- Managed audience Q&A', id: 'Contoh berita acara panel.\n\n- Menyiapkan pertanyaan pemandu bersama pembicara\n- Mengelola sesi tanya jawab' },
  },
  {
    slug: 'national-creative-expo-2025', title: 'National Creative Expo 2025',
    role: 'Master of Ceremonies', category: 'MC', level: 'National',
    date: '2025-06-21', ongoing: false, location: 'Yogyakarta, Indonesia', organizer: 'Sample Organizer',
    summary: { en: 'Main stage host for a one-day creative expo.', id: 'Pembawa acara panggung utama untuk expo kreatif satu hari.' },
    body: { en: 'A sample recap for a main stage hosting job.', id: 'Contoh berita acara untuk tugas MC panggung utama.' },
  },
  {
    slug: 'campus-orientation-2024', title: 'Campus Orientation 2024',
    role: 'Event Chair', category: 'Committee', level: 'Campus',
    date: '2024-09-10', ongoing: false, location: 'Semarang, Indonesia', organizer: 'Student Council',
    summary: { en: 'Led a 40-person committee for the new student orientation.', id: 'Memimpin panitia 40 orang untuk orientasi mahasiswa baru.' },
    body: { en: 'A sample recap for a committee role.\n\n- Led weekly planning meetings\n- Coordinated logistics and volunteers', id: 'Contoh berita acara peran panitia.\n\n- Memimpin rapat perencanaan mingguan\n- Mengoordinasi logistik dan relawan' },
  },
]
