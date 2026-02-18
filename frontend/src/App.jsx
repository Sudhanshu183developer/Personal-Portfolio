import React, { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Skills from './pages/Skills'
import Achievements from './pages/Achievements'
import SlidesDots from './components/SlidesDots'

const SECTIONS = ['home', 'projects', 'profile', 'skills', 'achievements', 'about', 'contact']
const COMPONENTS = {
  home: Home,
  projects: Projects,
  profile: Profile,
  skills: Skills,
  achievements: Achievements,
  about: About,
  contact: Contact
}

export default function App(){
  const [page, setPage] = useState('home')
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      window.requestAnimationFrame(() => {
        const scrollLeft = el.scrollLeft
        const w = el.clientWidth || 1
        const idx = Math.round(scrollLeft / w)
        const key = SECTIONS[Math.min(Math.max(idx, 0), SECTIONS.length - 1)]
        setPage(key)
        ticking = false
      })
      ticking = true
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const onNavigate = (id) => {
    const el = containerRef.current
    if (!el) return
    const idx = SECTIONS.indexOf(id)
    if (idx === -1) return
    const w = el.clientWidth || 0
    el.scrollTo({ left: idx * w, behavior: 'smooth' })
    setPage(id)
  }

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') {
        const idx = SECTIONS.indexOf(page)
        if (idx < SECTIONS.length - 1) onNavigate(SECTIONS[idx + 1])
      } else if (e.key === 'ArrowLeft') {
        const idx = SECTIONS.indexOf(page)
        if (idx > 0) onNavigate(SECTIONS[idx - 1])
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [page])

  return (
    <div className="app-root">
      <Navbar current={page} onNavigate={onNavigate} />
      <SlidesDots sections={SECTIONS} current={page} onNavigate={onNavigate} />
      <main ref={containerRef} className="slides">
        {SECTIONS.map((id) => {
          const Comp = COMPONENTS[id]
          return (
            <div className="slide" id={id} key={id}>
              {React.createElement(Comp)}
            </div>
          )
        })}
      </main>
    </div>
  )
}
