import React from 'react'

export default function SlidesDots({ sections = [], current, onNavigate }){
  return (
    <div className="slides-dots" aria-hidden="false">
      {sections.map(s => (
        <button
          key={s}
          className={s === current ? 'dot active' : 'dot'}
          onClick={() => onNavigate(s)}
          aria-label={`Go to ${s}`}
        />
      ))}
    </div>
  )
}
