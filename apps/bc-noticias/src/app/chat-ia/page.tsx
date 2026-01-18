'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import axios from 'axios'

interface Message {
  id: string
  pregunta: string
  respuesta: string
  timestamp: string
}

export default function ChatIAPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      pregunta: input,
      respuesta: '',
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setLoading(true)

    try {
      const response = await axios.post(`${API_URL}/api/chat/message`, {
        message: currentInput,
      })

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        pregunta: '',
        respuesta: response.data.respuesta,
        timestamp: response.data.timestamp,
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        pregunta: '',
        respuesta: 'Lo siento, hubo un error al procesar tu mensaje. Por favor intenta de nuevo.',
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
      {/* Header mejorado */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-bc-blue to-blue-700 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-white text-sm font-bold">BC</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-bc-blue to-blue-600 bg-clip-text text-transparent">
                    Chat con IA
                  </h1>
                  <p className="text-xs text-gray-500">Asistente virtual de BC Noticias</p>
                </div>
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

      {/* Chat Container mejorado */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-5xl">
        <div className="bg-white rounded-3xl shadow-2xl h-[calc(100vh-200px)] flex flex-col border border-gray-200 overflow-hidden">
          {/* Messages mejorado */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-gray-50 to-white">
            {messages.length === 0 && (
              <div className="text-center mt-20">
                <div className="inline-block p-6 bg-gradient-to-br from-bc-blue to-blue-700 rounded-full mb-6 shadow-lg">
                  <span className="text-6xl">🤖</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Hola, soy el asistente de BC Noticias
                </h3>
                <p className="text-gray-600 max-w-md mx-auto mb-8">
                  Puedes preguntarme sobre las noticias más recientes de Manizales y Caldas. 
                  Estoy aquí para ayudarte a encontrar la información que necesitas.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  {[
                    '¿Cuáles son las últimas noticias?',
                    'Noticias de deportes',
                    'Eventos en Manizales'
                  ].map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInput(suggestion)}
                      className="px-4 py-2 bg-gray-100 hover:bg-bc-blue hover:text-white rounded-lg text-sm transition-all text-left"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div key={message.id} className="space-y-2">
                {message.pregunta && (
                  <div className="flex justify-end">
                    <div className="max-w-[80%] lg:max-w-[70%]">
                      <div className="bg-gradient-to-br from-bc-blue to-blue-700 text-white rounded-2xl rounded-tr-sm px-6 py-4 shadow-lg">
                        <p className="text-white leading-relaxed">{message.pregunta}</p>
                      </div>
                    </div>
                  </div>
                )}
                {message.respuesta && (
                  <div className="flex justify-start">
                    <div className="max-w-[80%] lg:max-w-[70%]">
                      <div className="bg-gray-100 text-gray-900 rounded-2xl rounded-tl-sm px-6 py-4 shadow-md border border-gray-200">
                        <div className="flex items-start space-x-2 mb-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-bc-blue to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-xs">🤖</span>
                          </div>
                          <p className="text-sm font-semibold text-gray-700">Asistente IA</p>
                        </div>
                        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{message.respuesta}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-6 py-4 shadow-md">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input mejorado */}
          <div className="border-t border-gray-200 p-6 bg-white">
            <div className="flex space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Escribe tu pregunta..."
                className="flex-1 border-2 border-gray-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-bc-blue focus:border-transparent transition-all"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-gradient-to-r from-bc-blue to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  'Enviar'
                )}
              </button>
            </div>
            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-800 flex items-start">
                <span className="mr-2">💡</span>
                <span>
                  <strong>Tip:</strong> El asistente IA puede responder preguntas sobre las noticias 
                  más recientes publicadas en BC Noticias. Si no tienes la información que buscas, 
                  intenta hacer una pregunta más específica.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
