import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import Preloader from './components/Preloader'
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
  const [pre, setPre] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && (window.location.hash === '' || window.location.hash === '#/'))
  return (
    <LangProvider>
      <DataProvider>
        <Shell />
        <AnimatePresence>{pre && <Preloader onDone={() => setPre(false)} />}</AnimatePresence>
      </DataProvider>
    </LangProvider>
  )
}
