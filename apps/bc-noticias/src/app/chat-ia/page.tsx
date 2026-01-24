'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { noticias, buscarNoticias } from '@/lib/mock-data'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const sugerencias = [
  '¿Cuáles son las últimas noticias?',
  '¿Qué eventos hay en Manizales?',
  'Noticias de deportes',
  '¿Cómo está el Once Caldas?',
  'Noticias de política',
  '¿Qué pasa en la Feria de Manizales?',
]

function generarRespuestaIA(pregunta: string): string {
  const preguntaLower = pregunta.toLowerCase()

  if (preguntaLower.includes('última') || preguntaLower.includes('reciente') || preguntaLower.includes('nueva')) {
    const recientes = noticias.slice(0, 3)
    return `Aquí están las noticias más recientes:\n\n${recientes.map((n, i) => `${i + 1}. **${n.titulo}**\n   ${n.resumen}\n   📅 ${new Date(n.fecha).toLocaleDateString('es-CO')}`).join('\n\n')}\n\n¿Te gustaría saber más sobre alguna de estas noticias?`
  }

  if (preguntaLower.includes('deporte') || preguntaLower.includes('fútbol') || preguntaLower.includes('once caldas')) {
    const deportes = noticias.filter(n => n.categoriaSlug === 'deportes')
    if (deportes.length > 0) {
      return `En noticias deportivas tenemos:\n\n${deportes.map(n => `⚽ **${n.titulo}**\n${n.resumen}`).join('\n\n')}\n\n¿Quieres más información sobre algún tema deportivo?`
    }
    return 'Actualmente no tenemos noticias deportivas destacadas. ¿Puedo ayudarte con otro tema?'
  }

  if (preguntaLower.includes('evento') || preguntaLower.includes('feria') || preguntaLower.includes('concierto')) {
    const eventos = noticias.filter(n => n.categoriaSlug === 'eventos')
    if (eventos.length > 0) {
      return `Estos son los eventos destacados:\n\n${eventos.map(n => `🎉 **${n.titulo}**\n${n.resumen}`).join('\n\n')}\n\n¿Te gustaría más detalles sobre algún evento?`
    }
    return 'No encontré eventos próximos. ¿Hay algo más en lo que pueda ayudarte?'
  }

  if (preguntaLower.includes('política') || preguntaLower.includes('alcald') || preguntaLower.includes('gobierno')) {
    const politica = noticias.filter(n => n.categoriaSlug === 'politica')
    if (politica.length > 0) {
      return `En el ámbito político:\n\n${politica.map(n => `🏛️ **${n.titulo}**\n${n.resumen}`).join('\n\n')}\n\n¿Necesitas más información sobre algún tema político?`
    }
    return 'No hay noticias políticas destacadas en este momento.'
  }

  const resultados = buscarNoticias(pregunta)
  if (resultados.length > 0) {
    return `Encontré ${resultados.length} ${resultados.length === 1 ? 'noticia relacionada' : 'noticias relacionadas'}:\n\n${resultados.slice(0, 3).map(n => `📰 **${n.titulo}**\n${n.resumen}`).join('\n\n')}\n\n¿Quieres que profundice en alguna de estas noticias?`
  }

  if (preguntaLower.includes('hola') || preguntaLower.includes('buenas') || preguntaLower.includes('hey')) {
    return '¡Hola! 👋 Soy el asistente virtual de BC Noticias. Estoy aquí para ayudarte a encontrar información sobre las últimas noticias de Manizales y Caldas. ¿Qué te gustaría saber hoy?'
  }

  if (preguntaLower.includes('gracias')) {
    return '¡De nada! 😊 Me alegra poder ayudarte. Si tienes más preguntas sobre noticias de Manizales, no dudes en consultarme.'
  }

  if (preguntaLower.includes('ayuda') || preguntaLower.includes('qué puedes hacer')) {
    return `Puedo ayudarte con:\n\n• 📰 Buscar noticias recientes\n• ⚽ Información deportiva local\n• 🎉 Eventos en Manizales\n• 🏛️ Noticias políticas\n• 🍽️ Novedades gastronómicas\n• 📚 Noticias de educación\n\nSimplemente pregúntame sobre cualquier tema y buscaré la información más relevante para ti.`
  }

  return `No encontré información específica sobre "${pregunta}", pero puedo ayudarte con noticias de:\n\n• Deportes y Once Caldas\n• Eventos y Feria de Manizales\n• Política local\n• Gastronomía\n• Educación\n• Y más...\n\n¿Sobre qué tema te gustaría saber?`
}

export default function ChatIAPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    const pregunta = input
    setInput('')
    setIsTyping(true)

    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    const respuesta = generarRespuestaIA(pregunta)

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'assistant',
      content: respuesta,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, aiMessage])
    setIsTyping(false)
  }

  const handleSugerencia = (sugerencia: string) => {
    setInput(sugerencia)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-[calc(100vh-180px)]">
          <div className="bg-gradient-to-r from-[#004B87] to-[#003366] px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Asistente BC Noticias</h1>
                <p className="text-white/70 text-sm">Powered by AI</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-white/70 text-sm">En línea</span>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-gradient-to-br from-[#004B87] to-[#FFD700] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">¡Hola! Soy tu asistente de noticias</h2>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Pregúntame sobre las últimas noticias de Manizales y Caldas. Estoy aquí para mantenerte informado.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {sugerencias.slice(0, 4).map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handleSugerencia(sug)}
                      className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-[#004B87] hover:text-white hover:border-[#004B87] transition-colors"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-[#004B87] to-[#003366] text-white rounded-tr-sm'
                      : 'bg-white text-gray-900 shadow-sm border border-gray-100 rounded-tl-sm'
                  }`}
                >
                  {message.type === 'assistant' && (
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
                      <div className="w-6 h-6 bg-gradient-to-br from-[#004B87] to-[#FFD700] rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <span className="text-xs font-medium text-gray-500">Asistente BC</span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                  <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                    {message.timestamp.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t bg-white">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escribe tu pregunta..."
                disabled={isTyping}
                className="flex-1 px-4 py-3 bg-gray-100 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004B87] disabled:opacity-50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="px-6 py-3 bg-gradient-to-r from-[#004B87] to-[#003366] text-white font-medium rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isTyping ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Enviar</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </button>
            </div>
            {messages.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {sugerencias.slice(0, 3).map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => handleSugerencia(sug)}
                    disabled={isTyping}
                    className="px-3 py-1.5 bg-gray-100 rounded-full text-xs text-gray-600 hover:bg-gray-200 transition-colors disabled:opacity-50"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
