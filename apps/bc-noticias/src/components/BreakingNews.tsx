'use client'

import { useState, useEffect } from 'react'

const breakingNews = [
  'Once Caldas clasifica a los cuartos de final de la Liga BetPlay',
  'Alcaldía anuncia nueva tarifa del transporte público para febrero',
  'Feria de Manizales 2025: más de 500.000 visitantes esperados',
  'Universidad de Caldas entre las mejores del país según ranking QS',
]

export default function BreakingNews() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-red-600 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-4">
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="animate-pulse">🔴</span>
          <span className="text-xs font-bold uppercase tracking-wider bg-white text-red-600 px-2 py-0.5 rounded">
            Última hora
          </span>
        </div>
        <div className="flex-1 overflow-hidden relative">
          <div className="animate-marquee whitespace-nowrap flex gap-16">
            {breakingNews.map((news, i) => (
              <span key={i} className="text-sm font-medium inline-flex items-center gap-2">
                {news}
                <span className="text-red-300">•</span>
              </span>
            ))}
            {breakingNews.map((news, i) => (
              <span key={`dup-${i}`} className="text-sm font-medium inline-flex items-center gap-2">
                {news}
                <span className="text-red-300">•</span>
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="flex-shrink-0 p-1 hover:bg-white/10 rounded transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
