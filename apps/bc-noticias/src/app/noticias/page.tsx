'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { Noticia } from '@bcnoticias/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

export default function NoticiasPage() {
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchNoticias()
  }, [])

  const fetchNoticias = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/noticias`)
      setNoticias(response.data)
    } catch (error) {
      console.error('Error fetching noticias:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header mejorado */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-bc-blue to-blue-700 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-white text-sm font-bold">BC</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-bc-blue to-blue-600 bg-clip-text text-transparent">
                  Todas las Noticias
                </h1>
              </Link>
            </div>
            <Link 
              href="/" 
              className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-bc-blue hover:text-white text-gray-700 transition-all duration-200 font-medium"
            >
              ← Volver
            </Link>
          </div>
        </div>
      </header>

      {/* Noticias Grid mejorado */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-bc-blue border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-bc-gold border-r-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <p className="mt-6 text-gray-600 font-medium">Cargando noticias...</p>
          </div>
        ) : noticias.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-block p-6 bg-gray-100 rounded-full mb-6">
              <span className="text-6xl">📰</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No hay noticias disponibles</h3>
            <p className="text-gray-600 mb-6">
              En este momento no hay noticias publicadas. Vuelve pronto para ver las últimas noticias.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="px-6 py-3 bg-bc-blue text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Volver al inicio
              </Link>
              <button
                onClick={() => fetchNoticias()}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all"
              >
                🔄 Recargar
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Últimas Noticias
              </h2>
              <p className="text-gray-600">
                {noticias.length} {noticias.length === 1 ? 'noticia' : 'noticias'} disponible{noticias.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {noticias.map((noticia, index) => (
                <Link
                  key={noticia.id}
                  href={`/noticia/${noticia.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {noticia.imagenes && noticia.imagenes.length > 0 ? (
                    <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                      <img
                        src={noticia.imagenes[0]}
                        alt={noticia.titulo}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-bc-blue/90 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                          {noticia.categoria}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-bc-blue to-blue-700 flex items-center justify-center">
                      <span className="text-6xl text-white/30">📰</span>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-bc-blue transition-colors">
                      {noticia.titulo}
                    </h3>
                    {noticia.resumen && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                        {noticia.resumen}
                      </p>
                    )}
                    <div className="flex justify-between items-center text-xs text-gray-500 pt-4 border-t border-gray-100">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(noticia.createdAt).toLocaleDateString('es-CO', { 
                          day: 'numeric', 
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {noticia.vistas} vistas
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  )
}
