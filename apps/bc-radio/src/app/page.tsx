'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function RadioPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState('BC Radio Online - Streaming 24/7')
  const [volume, setVolume] = useState(70)

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
    // Aquí se integrará el streaming real
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header - Alineado con BC Noticias */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-bc-blue to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">📻</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-bc-blue to-blue-600 bg-clip-text text-transparent">
                  BC Radio
                </h1>
                <p className="text-xs text-gray-500 font-medium">Bese la Radio - Streaming 24/7</p>
              </div>
            </div>
            <nav>
              <Link 
                href="/" 
                className="px-4 py-2 rounded-lg text-gray-700 hover:bg-bc-blue hover:text-white transition-all duration-200 font-medium text-sm"
              >
                ← Volver a BC Noticias
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Estilo BC Noticias */}
      <section className="relative overflow-hidden bg-gradient-to-br from-bc-blue via-blue-700 to-blue-900 text-white py-20 px-6">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        <div className="container mx-auto relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-6 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span className="text-sm font-semibold">Streaming en vivo desde Manizales</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Tu Radio en Línea
              <span className="block text-bc-gold mt-2">24 Horas al Día</span>
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 font-light max-w-2xl mx-auto">
              Escucha BC Radio desde cualquier lugar. Noticias, música y entretenimiento 
              para toda Caldas.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Player Section - Minimalista y Moderno */}
      <section className="py-16 px-6 -mt-10">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-8 md:p-12">
            {/* Radio Logo Minimalista */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className={`w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-bc-blue via-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-xl transform transition-transform duration-300 ${isPlaying ? 'scale-105' : ''}`}>
                  <span className="text-6xl md:text-8xl">📻</span>
                </div>
                {isPlaying && (
                  <div className="absolute inset-0 rounded-full border-4 border-bc-gold animate-ping opacity-50"></div>
                )}
              </div>
            </div>

            {/* Track Info */}
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">
                {currentTrack}
              </h3>
              <p className="text-gray-600 mb-4">Manizales, Caldas - Colombia</p>
              
              {/* Status Badge Minimalista */}
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full">
                <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                <span className="text-sm font-medium text-gray-700">
                  {isPlaying ? 'En Vivo' : 'Pausado'}
                </span>
              </div>
            </div>

            {/* Controls Minimalistas */}
            <div className="flex justify-center items-center space-x-6 mb-10">
              <button 
                className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
                title="Anterior"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.445 14.832A1 1 0 0010 14v-2.798l5.445 3.63A1 1 0 0017 14V6a1 1 0 00-1.555-.832L10 8.798V6a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4z"/>
                </svg>
              </button>
              
              <button
                onClick={togglePlay}
                className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-bc-blue to-blue-700 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                {isPlaying ? (
                  <svg className="w-10 h-10 md:w-12 md:h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"/>
                  </svg>
                ) : (
                  <svg className="w-10 h-10 md:w-12 md:h-12 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
                  </svg>
                )}
              </button>
              
              <button 
                className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
                title="Siguiente"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0011 6v2.798l-5.445-3.63z"/>
                </svg>
              </button>
            </div>

            {/* Volume Control Minimalista */}
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Volumen</label>
                <span className="text-sm font-bold text-gray-900">{volume}%</span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-bc-blue"
                  style={{
                    background: `linear-gradient(to right, #004B87 0%, #004B87 ${volume}%, #e5e7eb ${volume}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Info Cards - Minimalistas */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '⏰', title: '24/7', description: 'Streaming continuo sin interrupciones' },
              { icon: '🆓', title: 'Gratis', description: 'Sin costo, sin suscripciones' },
              { icon: '📍', title: 'Manizales', description: 'Desde tu ciudad para el mundo' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-4xl mb-3 text-center">{item.icon}</div>
                <h3 className="font-bold text-xl mb-2 text-center text-gray-900">{item.title}</h3>
                <p className="text-gray-600 text-sm text-center">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Programación - Minimalista */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-900">Programación</h3>
            <div className="space-y-3">
              {[
                { hora: '06:00 - 10:00', programa: 'Buenos Días Manizales' },
                { hora: '10:00 - 14:00', programa: 'Mediodía Informativo' },
                { hora: '14:00 - 18:00', programa: 'Tarde de Noticias' },
                { hora: '18:00 - 22:00', programa: 'Noche Informativa' },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200">
                  <div>
                    <p className="font-semibold text-gray-900">{item.programa}</p>
                    <p className="text-sm text-gray-600">{item.hora}</p>
                  </div>
                  <div className="w-2 h-2 bg-bc-blue rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Alineado con BC Noticias */}
      <footer className="bg-white border-t border-gray-200 py-12 px-6 mt-20">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-bc-blue to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white">📻</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">BC Radio</h3>
          </div>
          <p className="text-gray-600 mb-2">Bese la Radio - Una señal que nunca duerme</p>
          <p className="text-gray-500 text-sm">
            &copy; 2024 BC Radio. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  )
}
