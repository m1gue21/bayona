'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Categoria } from '@/lib/mock-data'

interface CategoryCardProps {
  categoria: Categoria
  count?: number
  index?: number
}

const colorMap: Record<string, { bg: string; hover: string; shadow: string }> = {
  'from-green-500 to-emerald-600': {
    bg: 'bg-gradient-to-br from-green-600 to-emerald-700',
    hover: 'hover:from-green-500 hover:to-emerald-600',
    shadow: 'shadow-green-500/30'
  },
  'from-orange-500 to-red-500': {
    bg: 'bg-gradient-to-br from-orange-600 to-red-600',
    hover: 'hover:from-orange-500 hover:to-red-500',
    shadow: 'shadow-orange-500/30'
  },
  'from-purple-500 to-pink-500': {
    bg: 'bg-gradient-to-br from-purple-600 to-pink-600',
    hover: 'hover:from-purple-500 hover:to-pink-500',
    shadow: 'shadow-purple-500/30'
  },
  'from-blue-600 to-indigo-700': {
    bg: 'bg-gradient-to-br from-blue-700 to-indigo-800',
    hover: 'hover:from-blue-600 hover:to-indigo-700',
    shadow: 'shadow-blue-600/30'
  },
  'from-cyan-500 to-blue-500': {
    bg: 'bg-gradient-to-br from-cyan-600 to-blue-600',
    hover: 'hover:from-cyan-500 hover:to-blue-500',
    shadow: 'shadow-cyan-500/30'
  },
  'from-amber-500 to-yellow-500': {
    bg: 'bg-gradient-to-br from-amber-600 to-orange-500',
    hover: 'hover:from-amber-500 hover:to-yellow-500',
    shadow: 'shadow-amber-500/30'
  },
  'from-teal-500 to-green-500': {
    bg: 'bg-gradient-to-br from-teal-600 to-green-600',
    hover: 'hover:from-teal-500 hover:to-green-500',
    shadow: 'shadow-teal-500/30'
  },
  'from-rose-500 to-pink-600': {
    bg: 'bg-gradient-to-br from-rose-600 to-pink-700',
    hover: 'hover:from-rose-500 hover:to-pink-600',
    shadow: 'shadow-rose-500/30'
  },
  'from-indigo-500 to-purple-600': {
    bg: 'bg-gradient-to-br from-indigo-600 to-purple-700',
    hover: 'hover:from-indigo-500 hover:to-purple-600',
    shadow: 'shadow-indigo-500/30'
  },
  'from-fuchsia-500 to-purple-500': {
    bg: 'bg-gradient-to-br from-fuchsia-600 to-purple-600',
    hover: 'hover:from-fuchsia-500 hover:to-purple-500',
    shadow: 'shadow-fuchsia-500/30'
  },
  'from-slate-500 to-gray-600': {
    bg: 'bg-gradient-to-br from-slate-600 to-gray-700',
    hover: 'hover:from-slate-500 hover:to-gray-600',
    shadow: 'shadow-slate-500/30'
  },
  'from-gray-700 to-slate-800': {
    bg: 'bg-gradient-to-br from-gray-800 to-slate-900',
    hover: 'hover:from-gray-700 hover:to-slate-800',
    shadow: 'shadow-gray-700/30'
  },
}

export default function CategoryCard({ categoria, count, index = 0 }: CategoryCardProps) {
  const colors = colorMap[categoria.color] || {
    bg: 'bg-gradient-to-br from-gray-600 to-gray-700',
    hover: 'hover:from-gray-500 hover:to-gray-600',
    shadow: 'shadow-gray-500/30'
  }

  return (
    <Link href={`/categoria/${categoria.slug}`} className="group block">
      <motion.article
        className={`relative h-48 rounded-2xl overflow-hidden ${colors.bg} ${colors.hover} p-5 shadow-lg ${colors.shadow} transition-all duration-300`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -8, scale: 1.02 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"
        />

        <motion.div
          className="absolute -top-6 -right-6 text-8xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500"
        >
          {categoria.icono}
        </motion.div>

        <motion.div
          className="absolute top-4 left-4 w-14 h-14 rounded-xl bg-white/25 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg"
          whileHover={{ scale: 1.1, rotate: -5 }}
        >
          <span className="text-3xl drop-shadow-lg">{categoria.icono}</span>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-white font-bold text-lg drop-shadow-md group-hover:translate-x-1 transition-transform">
              {categoria.nombre}
            </h3>
            <motion.div
              className="w-8 h-8 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-white/30"
              whileHover={{ scale: 1.1 }}
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>
          <p className="text-white/90 text-sm line-clamp-1 mb-3 drop-shadow">{categoria.descripcion}</p>
          {count !== undefined && (
            <motion.span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/25 backdrop-blur-md rounded-full text-xs text-white font-semibold border border-white/30 shadow-sm"
              whileHover={{ scale: 1.05 }}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
              </svg>
              {count} noticias
            </motion.span>
          )}
        </div>

        <motion.div
          className="absolute inset-0 border-2 border-white/0 group-hover:border-white/40 rounded-2xl transition-all duration-300"
        />

        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.article>
    </Link>
  )
}
