'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { noticias } from '@/lib/mock-data'

export default function TrendingBar() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const trending = noticias.slice(0, 5)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trending.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [trending.length])

  return (
    <div className="bg-[#004B87] text-white py-2">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider">Tendencia</span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="relative h-6">
            {trending.map((noticia, index) => (
              <Link
                key={noticia.id}
                href={`/noticia/${noticia.slug}`}
                className={`absolute inset-0 flex items-center transition-all duration-500 ${
                  index === currentIndex
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <span className="text-sm truncate hover:text-[#FFD700] transition-colors">
                  <span className="text-[#FFD700] mr-2">#{index + 1}</span>
                  {noticia.titulo}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {trending.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                index === currentIndex ? 'bg-[#FFD700]' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
