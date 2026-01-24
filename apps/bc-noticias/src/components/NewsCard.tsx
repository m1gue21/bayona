'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Noticia } from '@/lib/mock-data'

interface NewsCardProps {
  noticia: Noticia
  variant?: 'default' | 'featured' | 'compact' | 'horizontal'
  index?: number
}

export default function NewsCard({ noticia, variant = 'default', index = 0 }: NewsCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)

    if (hours < 1) return 'Hace unos minutos'
    if (hours < 24) return `Hace ${hours}h`
    if (days < 7) return `Hace ${days}d`
    return date.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
  }

  if (variant === 'featured') {
    return (
      <Link href={`/noticia/${noticia.slug}`} className="group block">
        <motion.article
          className="relative h-[500px] rounded-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.01 }}
        >
          <Image
            src={noticia.imagen}
            alt={noticia.titulo}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
            whileHover={{ background: "linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.5), transparent)" }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <motion.div
              className="flex items-center gap-3 mb-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <motion.span
                className="px-3 py-1 bg-[#FFD700] text-gray-900 text-xs font-semibold rounded-full"
                whileHover={{ scale: 1.05 }}
              >
                {noticia.categoria}
              </motion.span>
              <span className="text-white/70 text-sm">{formatDate(noticia.fecha)}</span>
            </motion.div>
            <motion.h2
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 group-hover:text-[#FFD700] transition-colors line-clamp-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {noticia.titulo}
            </motion.h2>
            <motion.p
              className="text-white/80 text-sm md:text-base line-clamp-2 mb-4 max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              {noticia.resumen}
            </motion.p>
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Image
                src={noticia.autor.avatar}
                alt={noticia.autor.nombre}
                width={36}
                height={36}
                className="rounded-full border-2 border-white/30"
              />
              <div>
                <p className="text-white text-sm font-medium">{noticia.autor.nombre}</p>
                <p className="text-white/60 text-xs">{noticia.tiempoLectura} min de lectura</p>
              </div>
            </motion.div>
          </div>
        </motion.article>
      </Link>
    )
  }

  if (variant === 'horizontal') {
    return (
      <Link href={`/noticia/${noticia.slug}`} className="group block">
        <motion.article
          className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          whileHover={{ x: 5, boxShadow: "0 10px 40px -10px rgba(0, 75, 135, 0.15)" }}
        >
          <div className="relative w-32 h-24 md:w-48 md:h-32 flex-shrink-0 rounded-lg overflow-hidden">
            <Image
              src={noticia.imagen}
              alt={noticia.titulo}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-[#004B87] bg-[#004B87]/10 px-2 py-0.5 rounded">
                {noticia.categoria}
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-xs text-gray-500">{formatDate(noticia.fecha)}</span>
            </div>
            <h3 className="font-semibold text-gray-900 group-hover:text-[#004B87] transition-colors line-clamp-2 mb-2">
              {noticia.titulo}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2 hidden md:block">
              {noticia.resumen}
            </p>
          </div>
        </motion.article>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/noticia/${noticia.slug}`} className="group block">
        <motion.article
          className="flex gap-3 py-3 border-b border-gray-100 last:border-0"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          whileHover={{ x: 3 }}
        >
          <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
            <Image
              src={noticia.imagen}
              alt={noticia.titulo}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-medium text-[#004B87]">{noticia.categoria}</span>
            <h4 className="font-medium text-sm text-gray-900 group-hover:text-[#004B87] transition-colors line-clamp-2 mt-1">
              {noticia.titulo}
            </h4>
            <span className="text-xs text-gray-500 mt-1 block">{formatDate(noticia.fecha)}</span>
          </div>
        </motion.article>
      </Link>
    )
  }

  return (
    <Link href={`/noticia/${noticia.slug}`} className="group block h-full">
      <motion.article
        className="bg-white rounded-2xl overflow-hidden border border-gray-100 h-full flex flex-col"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 75, 135, 0.15)" }}
      >
        <div className="relative h-48 overflow-hidden">
          <Image
            src={noticia.imagen}
            alt={noticia.titulo}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <motion.div
            className="absolute top-3 left-3"
            whileHover={{ scale: 1.05 }}
          >
            <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-[#004B87] text-xs font-semibold rounded-full shadow-sm">
              {noticia.categoria}
            </span>
          </motion.div>
          <motion.div
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
            whileHover={{ scale: 1.1 }}
          >
            <svg className="w-4 h-4 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatDate(noticia.fecha)}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>{noticia.tiempoLectura} min</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {noticia.vistas.toLocaleString()}
            </span>
          </div>
          <h3 className="font-bold text-gray-900 group-hover:text-[#004B87] transition-colors line-clamp-2 mb-2 flex-grow text-lg">
            {noticia.titulo}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2 mb-4">
            {noticia.resumen}
          </p>
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <Image
              src={noticia.autor.avatar}
              alt={noticia.autor.nombre}
              width={32}
              height={32}
              className="rounded-full ring-2 ring-gray-100"
            />
            <div>
              <span className="text-sm font-medium text-gray-900">{noticia.autor.nombre}</span>
              <p className="text-xs text-gray-500">{noticia.autor.rol}</p>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}
