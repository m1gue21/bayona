'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function FundacionWhitePage() {
  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState('')

  const handleWhatsAppRedirect = () => {
    const phoneNumber = '3016976068'
    const message = encodeURIComponent('Hola, me interesa conocer más sobre Fundación White')
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header - Alineado con BC Noticias */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">W</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
                  Fundación White
                </h1>
                <p className="text-xs text-gray-500 font-medium">Dejamos huella en tu corazón</p>
              </div>
            </div>
            <nav>
              <Link 
                href="/" 
                className="px-4 py-2 rounded-lg text-gray-700 hover:bg-green-600 hover:text-white transition-all duration-200 font-medium text-sm"
              >
                ← Volver a BC Noticias
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Estilo BC Noticias */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-700 to-teal-800 text-white py-20 px-6">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        <div className="container mx-auto relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-6 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span className="text-sm font-semibold">Responsabilidad Social Empresarial</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Dejamos huella
              <span className="block text-yellow-300 mt-2">en tu corazón</span>
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-gray-100 font-light max-w-2xl mx-auto">
              Desde la tierra para la tierra. Trabajamos por dejar una marca positiva 
              en cada persona que tocamos, creando un impacto real en nuestra comunidad.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={handleWhatsAppRedirect}
                className="group relative px-8 py-4 bg-yellow-400 text-green-800 rounded-xl font-bold text-lg shadow-2xl hover:shadow-yellow-400/50 transition-all duration-300 hover:scale-105 transform"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>💬</span>
                  <span>Hablar por WhatsApp</span>
                </span>
              </button>
              <button
                onClick={() => setChatOpen(!chatOpen)}
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 transform shadow-lg"
              >
                {chatOpen ? 'Cerrar Chat' : 'Abrir Chatbot'}
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Mission Cards - Minimalistas */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
              Nuestra Misión
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Trabajamos con pasión y dedicación para crear un impacto positivo y sostenible
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                icon: '💚', 
                title: 'Compromiso Social', 
                description: 'Trabajamos activamente por el bienestar de nuestra comunidad, enfocándonos en proyectos que generan un impacto real y sostenible.',
                gradient: 'from-green-500 to-emerald-600'
              },
              { 
                icon: '🤝', 
                title: 'Trabajo en Equipo', 
                description: 'Creemos en el poder de la colaboración. Unimos esfuerzos para crear cambios positivos que perduran en el tiempo.',
                gradient: 'from-blue-500 to-indigo-600'
              },
              { 
                icon: '🌱', 
                title: 'Sostenibilidad', 
                description: 'Cada acción que emprendemos tiene en cuenta el impacto a largo plazo, tanto en las personas como en nuestro entorno.',
                gradient: 'from-teal-500 to-cyan-600'
              },
              { 
                icon: '❤️', 
                title: 'Corazón', 
                description: 'Todo lo que hacemos nace del corazón. Dejamos huella porque trabajamos con pasión y dedicación genuina.',
                gradient: 'from-pink-500 to-rose-600'
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center text-2xl mb-4 shadow-md`}>
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalista */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto text-center max-w-3xl">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-900">
            ¿Quieres ser parte del cambio?
          </h3>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
            Contáctanos y conoce cómo puedes colaborar con nuestra misión
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={handleWhatsAppRedirect}
              className="group relative px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 transform flex items-center space-x-2"
            >
              <span>💬</span>
              <span>Hablar por WhatsApp</span>
            </button>
            <button
              onClick={() => setChatOpen(!chatOpen)}
              className="px-8 py-4 bg-white border-2 border-green-600 text-green-600 hover:bg-green-50 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 transform shadow-lg"
            >
              {chatOpen ? 'Cerrar Chat' : 'Abrir Chatbot'}
            </button>
          </div>
        </div>
      </section>

      {/* Chatbot - Minimalista */}
      {chatOpen && (
        <div className="fixed bottom-4 right-4 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 animate-slide-up">
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span>💬</span>
              </div>
              <h4 className="font-bold">Chatbot Fundación White</h4>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>
          </div>
          <div className="p-4 h-64 overflow-y-auto bg-gray-50">
            <div className="mb-4">
              <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-200">
                <p className="text-sm text-gray-800">
                  Hola, soy el asistente de Fundación White. ¿En qué puedo ayudarte?
                </p>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { text: '💬 Hablar con un representante por WhatsApp', action: handleWhatsAppRedirect },
                { text: '📋 Información sobre nuestros programas', action: () => {} },
                { text: '🤝 Cómo colaborar', action: () => {} },
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={item.action}
                  className="w-full text-left bg-white hover:bg-green-50 p-3 rounded-xl transition-all border border-gray-200 hover:border-green-300 text-sm"
                >
                  {item.text}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe tu mensaje..."
                className="flex-1 border-2 border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button className="bg-gradient-to-r from-green-600 to-emerald-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all">
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer - Alineado con BC Noticias */}
      <footer className="bg-white border-t border-gray-200 py-12 px-6 mt-20">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white text-xl font-bold">W</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Fundación White</h3>
          </div>
          <p className="text-gray-600 mb-2">Dejamos huella en tu corazón</p>
          <p className="text-gray-500 text-sm">
            &copy; 2024 Fundación White. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  )
}
