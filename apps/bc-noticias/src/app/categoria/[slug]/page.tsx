'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import { Noticia, CATEGORIAS, Categoria } from '@bcnoticias/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

export default function CategoriaPage() {
  const params = useParams()
  const slug = params.slug as string
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [loading, setLoading] = useState(true)
  const categoria = CATEGORIAS[slug as Categoria]

  useEffect(() => {
    if (slug) {
      fetchNoticiasByCategoria(slug)
    }
  }, [slug])

  const fetchNoticiasByCategoria = async (categoriaSlug: string) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/noticias/categoria/${categoriaSlug}`
      )
      setNoticias(response.data)
    } catch (error) {
      console.error('Error fetching noticias:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!categoria) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Categoría no encontrada</h1>
          <Link href="/" className="text-bc-blue hover:underline">
            Volver al inicio
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-bc-blue text-white py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center space-x-2">
              <span>{categoria.icon}</span>
              <span>{categoria.nombre}</span>
            </h1>
          </div>
          <Link href="/" className="hover:text-bc-gold transition">
            ← Volver
          </Link>
        </div>
      </header>

      {/* Noticias */}
      <section className="container mx-auto px-6 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-bc-blue"></div>
            <p className="mt-4 text-gray-600">Cargando noticias...</p>
          </div>
        ) : noticias.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">
              No hay noticias disponibles en esta categoría.
            </p>
            <Link
              href="/"
              className="mt-4 inline-block text-bc-blue hover:underline"
            >
              Volver al inicio
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {noticias.map((noticia) => (
              <Link
                key={noticia.id}
                href={`/noticia/${noticia.slug}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {noticia.imagenes && noticia.imagenes.length > 0 && (
                  <div className="h-48 bg-gray-200 relative">
                    <img
                      src={noticia.imagenes[0]}
                      alt={noticia.titulo}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {noticia.titulo}
                  </h2>
                  {noticia.resumen && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {noticia.resumen}
                    </p>
                  )}
                  <div className="text-xs text-gray-500">
                    {new Date(noticia.createdAt).toLocaleDateString('es-CO')}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
