import { Routes, Route, useLocation } from 'react-router-dom'
import { LangProvider } from './lib/i18n'
import { DataProvider, useData } from './lib/data'
import Home from './pages/Home'
import EventDetail from './pages/EventDetail'
import Admin from './pages/Admin'
import { NotFound, Maintenance } from './pages/Status'

function Shell() {
  const { settings, loading } = useData()
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  if (!loading && settings.maintenance && !isAdmin) return <Maintenance />
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events/:slug" element={<EventDetail />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default function App() {
  return (
    <LangProvider>
      <DataProvider>
        <Shell />
      </DataProvider>
    </LangProvider>
  )
}
