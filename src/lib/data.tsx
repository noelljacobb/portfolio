import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react'
import { EventItem, Settings, seedEvents, seedSettings } from '../data/seedData'
import { supabase } from './supabase'

export function sortEvents(list: EventItem[], order: 'desc' | 'asc' = 'desc') {
  const dir = order === 'desc' ? -1 : 1
  return [...list].sort((a, b) => {
    if (a.ongoing !== b.ongoing) return a.ongoing ? -1 : 1 // yang berjalan selalu di atas
    return a.date.localeCompare(b.date) * dir
  })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapEvent = (r: any): EventItem => ({
  slug: r.slug, title: r.title, role: r.role, category: r.category, level: r.level,
  date: r.event_date, endDate: r.end_date, ongoing: !!r.is_ongoing,
  location: r.location ?? '', organizer: r.organizer ?? '',
  summary: { en: r.summary_en ?? '', id: r.summary_id ?? '' },
  body: { en: r.body_en ?? '', id: r.body_id ?? '' },
})

interface DataCtx { events: EventItem[]; settings: Settings; loading: boolean; reload: () => void }
const Ctx = createContext<DataCtx>({ events: seedEvents, settings: seedSettings, loading: false, reload: () => {} })

export function DataProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<EventItem[]>(seedEvents)
  const [settings, setSettings] = useState<Settings>(seedSettings)
  const [loading, setLoading] = useState(!!supabase)
  const [tick, setTick] = useState(0)
  const reload = useCallback(() => setTick((n) => n + 1), [])

  useEffect(() => {
    if (!supabase) return
    let live = true
    Promise.all([
      supabase.from('events').select('*').eq('published', true),
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    ])
      .then(([e, s]) => {
        if (!live) return
        if (e.data && e.data.length) setEvents(e.data.map(mapEvent))
        if (s.data) setSettings({ maintenance: !!s.data.maintenance_mode, msgEn: s.data.message_en ?? '', msgId: s.data.message_id ?? '' })
        setLoading(false)
      })
      .catch(() => { if (live) setLoading(false) })
    return () => { live = false }
  }, [tick])

  return <Ctx.Provider value={{ events, settings, loading, reload }}>{children}</Ctx.Provider>
}
export const useData = () => useContext(Ctx)
