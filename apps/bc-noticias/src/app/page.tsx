import Link from 'next/link'
import React from 'react'

export default function Home() {
  return (
    <React.Fragment>
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
        {/* Header mejorado */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-bc-blue to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                    <span className="text-white text-xl font-bold">BC</span>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-bc-blue to-blue-600 bg-clip-text text-transparent">
                      BC Noticias
                    </h1>
                    <p className="text-xs text-gray-500 font-medium">Manizales - Caldas</p>
                  </div>
                </div>
              </div>
              <nav className="hidden md:flex items-center space-x-1">
                <Link 
                  href="/noticias" 
                  className="px-4 py-2 rounded-lg text-gray-700 hover:bg-bc-blue hover:text-white transition-all duration-200 font-medium text-sm"
                >
                  Noticias
                </Link>
                <Link 
                  href="/chat-ia" 
                  className="px-4 py-2 rounded-lg text-gray-700 hover:bg-bc-blue hover:text-white transition-all duration-200 font-medium text-sm"
                >
                  Chat IA
                </Link>
                <Link 
                  href="/radio" 
                  className="px-4 py-2 rounded-lg text-gray-700 hover:bg-bc-blue hover:text-white transition-all duration-200 font-medium text-sm"
                >
                  BC Radio
                </Link>
                <Link 
                  href="/fundacion-white" 
                  className="px-4 py-2 rounded-lg bg-bc-blue text-white hover:bg-blue-700 transition-all duration-200 font-medium text-sm shadow-md"
                >
                  Fundación White
                </Link>
              </nav>
              <button className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section mejorado */}
        <section className="relative overflow-hidden bg-gradient-to-br from-bc-blue via-blue-700 to-blue-900 text-white py-24 px-6">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
          <div className="container mx-auto relative z-10 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="inline-block mb-6 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                <span className="text-sm font-semibold">De la tierra para la tierra</span>
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
                Noticias de la Tierra
                <span className="block text-bc-gold mt-2">para la Tierra</span>
              </h2>
              <p className="text-xl md:text-2xl mb-10 text-gray-100 font-light max-w-2xl mx-auto">
                Tu fuente confiable de información en Manizales y Caldas. 
                Noticias locales con inteligencia artificial.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link
                  href="/noticias"
                  className="group relative px-8 py-4 bg-bc-gold text-bc-blue rounded-xl font-bold text-lg shadow-2xl hover:shadow-bc-gold/50 transition-all duration-300 hover:scale-105 transform"
                >
                  <span className="relative z-10">Explorar Noticias</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-bc-gold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </Link>
                <Link
                  href="/chat-ia"
                  className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 transform shadow-lg"
                >
                  💬 Chat con IA
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
        </section>

        {/* Categorías principales mejoradas */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-bc-blue to-blue-600 bg-clip-text text-transparent">
                Nuestras Categorías
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Explora nuestras secciones especializadas en diferentes temas de interés
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[
                { name: 'Arena Deportiva', slug: 'deportes', icon: '⚽', color: 'from-green-500 to-emerald-600' },
                { name: 'Entre Platos', slug: 'comida', icon: '🍽️', color: 'from-orange-500 to-red-600' },
                { name: 'El Plan Manizales', slug: 'eventos', icon: '🎉', color: 'from-pink-500 to-rose-600' },
                { name: 'La Corul', slug: 'politica', icon: '🏛️', color: 'from-indigo-500 to-blue-600' },
                { name: 'Pasaporte Viajero', slug: 'turismo', icon: '✈️', color: 'from-cyan-500 to-blue-600' },
                { name: 'Haciendo Empresa', slug: 'empresa', icon: '💼', color: 'from-purple-500 to-indigo-600' },
                { name: 'Palabra de Vecino', slug: 'voz-ciudadana', icon: '🗣️', color: 'from-teal-500 to-cyan-600' },
                { name: 'Desde el Andén', slug: 'personajes', icon: '👥', color: 'from-amber-500 to-orange-600' },
                { name: 'Al Aula', slug: 'educacion', icon: '📚', color: 'from-blue-500 to-indigo-600' },
                { name: 'Playlist', slug: 'musica', icon: '🎵', color: 'from-violet-500 to-purple-600' },
                { name: '¿Qué Piensas?', slug: 'foro', color: 'from-slate-500 to-gray-600', icon: '💭' },
                { name: 'Ojo Ciudadano', slug: 'batman', icon: '👁️', color: 'from-gray-700 to-gray-900' },
              ].map((categoria) => (
                <Link
                  key={categoria.slug}
                  href={`/categoria/${categoria.slug}`}
                  className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${categoria.color}`}></div>
                  <div className="flex flex-col items-center text-center pt-2">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {categoria.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-bc-blue transition-colors">
                      {categoria.name}
                    </h3>
                    <div className="mt-4 flex items-center text-sm text-gray-500 group-hover:text-bc-blue transition-colors">
                      <span>Explorar</span>
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Footer mejorado */}
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-6 mt-20">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-bc-blue to-blue-700 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">BC</span>
                  </div>
                  <h3 className="text-xl font-bold">BC Noticias</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  De la tierra para la tierra. Noticias de Manizales y Caldas con inteligencia artificial.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-lg">Secciones</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="/noticias" className="hover:text-bc-gold transition-colors flex items-center group">
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                      <span className="ml-2">Noticias</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/radio" className="hover:text-bc-gold transition-colors flex items-center group">
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                      <span className="ml-2">BC Radio</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/canal-b" className="hover:text-bc-gold transition-colors flex items-center group">
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                      <span className="ml-2">Canal B</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/fundacion-white" className="hover:text-bc-gold transition-colors flex items-center group">
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                      <span className="ml-2">Fundación White</span>
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-lg">Contacto</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li className="flex items-start">
                    <span className="mr-2">📍</span>
                    <span>Manizales, Caldas, Colombia</span>
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2">📞</span>
                    <a href="tel:+573016976068" className="hover:text-bc-gold transition-colors">
                      301 697 6068
                    </a>
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2">🌐</span>
                    <a href="https://www.bcnoticias.com.co" target="_blank" rel="noopener noreferrer" className="hover:text-bc-gold transition-colors">
                      bcnoticias.com.co
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-lg">Síguenos</h4>
                <p className="text-gray-400 text-sm mb-4">Conecta con nosotros en redes sociales</p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-bc-blue rounded-lg flex items-center justify-center transition-colors">
                    <span className="text-lg">📘</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-bc-blue rounded-lg flex items-center justify-center transition-colors">
                    <span className="text-lg">📷</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-bc-blue rounded-lg flex items-center justify-center transition-colors">
                    <span className="text-lg">🐦</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 mt-8">
              <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
                <p>&copy; 2024 BC Noticias. Todos los derechos reservados.</p>
                <p className="mt-2 md:mt-0">Hecho con ❤️ para Manizales y Caldas</p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </React.Fragment>
  )
}
