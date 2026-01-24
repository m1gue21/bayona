'use client'

import { useState, useMemo } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NewsCard from '@/components/NewsCard'
import Sidebar from '@/components/Sidebar'
import { noticias, categorias } from '@/lib/mock-data'

export default function NoticiasPage() {
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todas')
  const [ordenar, setOrdenar] = useState<'recientes' | 'populares'>('recientes')
  const [busqueda, setBusqueda] = useState('')

  const noticiasFiltradas = useMemo(() => {
    let resultado = [...noticias]

    if (filtroCategoria !== 'todas') {
      resultado = resultado.filter(n => n.categoriaSlug === filtroCategoria)
    }

    if (busqueda) {
      const query = busqueda.toLowerCase()
      resultado = resultado.filter(n =>
        n.titulo.toLowerCase().includes(query) ||
        n.resumen.toLowerCase().includes(query) ||
        n.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    if (ordenar === 'populares') {
      resultado.sort((a, b) => b.vistas - a.vistas)
    } else {
      resultado.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
    }

    return resultado
  }, [filtroCategoria, ordenar, busqueda])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-gradient-to-r from-[#004B87] to-[#003366] text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Todas las Noticias</h1>
          <p className="text-white/80">Mantente informado con lo último de Manizales y Caldas</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Buscar noticias..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004B87] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#004B87] bg-white"
              >
                <option value="todas">Todas las categorías</option>
                {categorias.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.icono} {cat.nombre}
                  </option>
                ))}
              </select>

              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setOrdenar('recientes')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    ordenar === 'recientes'
                      ? 'bg-white text-[#004B87] shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Recientes
                </button>
                <button
                  onClick={() => setOrdenar('populares')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    ordenar === 'populares'
                      ? 'bg-white text-[#004B87] shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Populares
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            {noticiasFiltradas.length} {noticiasFiltradas.length === 1 ? 'noticia encontrada' : 'noticias encontradas'}
          </p>
          {(filtroCategoria !== 'todas' || busqueda) && (
            <button
              onClick={() => {
                setFiltroCategoria('todas')
                setBusqueda('')
              }}
              className="text-sm text-[#004B87] hover:underline flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Limpiar filtros
            </button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {noticiasFiltradas.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron noticias</h3>
                <p className="text-gray-600">Intenta con otros filtros o términos de búsqueda</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {noticiasFiltradas.map((noticia) => (
                  <NewsCard key={noticia.id} noticia={noticia} />
                ))}
              </div>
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
