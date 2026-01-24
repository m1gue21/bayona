'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { noticias, categorias } from '@/lib/mock-data'

export default function Sidebar() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const popularNews = [...noticias].sort((a, b) => b.vistas - a.vistas).slice(0, 5)

  const handleSubscribe = () => {
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <aside className="space-y-6">
      <div className="bg-gradient-to-br from-[#004B87] to-[#003366] rounded-xl p-5 text-white">
        <h3 className="font-bold text-lg mb-2">Suscríbete</h3>
        <p className="text-sm text-white/80 mb-4">Recibe las noticias más importantes en tu correo.</p>
        {subscribed ? (
          <div className="flex items-center gap-2 text-[#FFD700]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm font-medium">¡Gracias por suscribirte!</span>
          </div>
        ) : (
          <div className="space-y-2">
            <input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm placeholder-white/50 focus:outline-none focus:border-[#FFD700]"
            />
            <button
              onClick={handleSubscribe}
              className="w-full py-2 bg-[#FFD700] text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition-colors text-sm"
            >
              Suscribirme
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Más leídas
        </h3>
        <div className="space-y-4">
          {popularNews.map((noticia, index) => (
            <Link key={noticia.id} href={`/noticia/${noticia.slug}`} className="group flex gap-3">
              <span className="text-2xl font-bold text-gray-200 group-hover:text-[#004B87] transition-colors w-8 flex-shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h4 className="text-sm font-medium text-gray-900 group-hover:text-[#004B87] transition-colors line-clamp-2">
                  {noticia.titulo}
                </h4>
                <span className="text-xs text-gray-500">{noticia.vistas.toLocaleString()} lecturas</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          Categorías
        </h3>
        <div className="flex flex-wrap gap-2">
          {categorias.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categoria/${cat.slug}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-[#004B87] hover:text-white rounded-full text-sm transition-colors"
            >
              <span>{cat.icono}</span>
              <span>{cat.nombre}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-gray-100 rounded-xl p-5 text-center">
        <p className="text-xs text-gray-500 mb-2">PUBLICIDAD</p>
        <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
          <span className="text-gray-400 text-sm">Espacio publicitario</span>
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          BC Radio en vivo
        </h3>
        <div className="bg-gradient-to-br from-[#004B87] to-[#FFD700] rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white font-medium text-sm">Ahora sonando</p>
              <p className="text-white/80 text-xs">Noticiero de la mañana</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1 h-3 bg-white rounded-full animate-pulse"></span>
              <span className="w-1 h-5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></span>
              <span className="w-1 h-4 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1 h-6 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></span>
            </div>
          </div>
          <a href="http://localhost:3001" className="w-full py-2 bg-white text-[#004B87] font-semibold rounded-lg hover:bg-gray-100 transition-colors text-sm flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Escuchar ahora
          </a>
        </div>
      </div>
    </aside>
  )
}
