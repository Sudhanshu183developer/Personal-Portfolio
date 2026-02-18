import React from 'react'

export default function Navbar({ current, onNavigate }){
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'profile', label: 'Profile' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ]
  return (
    <header className="nav">
      <div className="brand" onClick={() => onNavigate('home')}>My Portfolio</div>
      <nav>
        {items.map(i => (
          <button
            key={i.id}
            className={i.id === current ? 'active' : ''}
            onClick={() => onNavigate(i.id)}
          >
            {i.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
