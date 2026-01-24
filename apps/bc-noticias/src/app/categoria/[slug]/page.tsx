'use client'

import { useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NewsCard from '@/components/NewsCard'
import Sidebar from '@/components/Sidebar'
import { getCategoriaPorSlug, getNoticiasPorCategoria, categorias } from '@/lib/mock-data'

export default function CategoriaPage() {
  const params = useParams()
  const slug = params.slug as string

  const categoria = useMemo(() => getCategoriaPorSlug(slug), [slug])
  const noticiasCat = useMemo(() => getNoticiasPorCategoria(slug), [slug])

  if (!categoria) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Categoría no encontrada</h1>
          <p className="text-gray-600 mb-6">La categoría que buscas no existe o ha sido eliminada.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#004B87] text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al inicio
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className={`bg-gradient-to-r ${categoria.color} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <span>/</span>
            <span>Categorías</span>
            <span>/</span>
            <span className="text-white">{categoria.nombre}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{categoria.icono}</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{categoria.nombre}</h1>
              <p className="text-white/80 max-w-2xl">{categoria.descripcion}</p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
              {noticiasCat.length} {noticiasCat.length === 1 ? 'noticia' : 'noticias'}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 overflow-x-auto">
        <div className="flex gap-2 pb-2">
          {categorias.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categoria/${cat.slug}`}
              className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                cat.slug === slug
                  ? 'bg-[#004B87] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span>{cat.icono}</span>
              <span>{cat.nombre}</span>
            </Link>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {noticiasCat.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{categoria.icono}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay noticias aún</h3>
                <p className="text-gray-600 mb-6">Pronto tendremos contenido en esta categoría.</p>
                <Link
                  href="/noticias"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#004B87] text-white font-medium rounded-lg hover:bg-blue-800 transition-colors"
                >
                  Ver todas las noticias
                </Link>
              </div>
            ) : (
              <>
                {noticiasCat[0] && (
                  <div className="mb-8">
                    <NewsCard noticia={noticiasCat[0]} variant="featured" />
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-6">
                  {noticiasCat.slice(1).map((noticia) => (
                    <NewsCard key={noticia.id} noticia={noticia} />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="hidden lg:block">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
