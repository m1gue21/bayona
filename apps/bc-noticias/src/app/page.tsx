'use client'

import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BreakingNews from '@/components/BreakingNews'
import TrendingBar from '@/components/TrendingBar'
import NewsCard from '@/components/NewsCard'
import CategoryCard from '@/components/CategoryCard'
import Sidebar from '@/components/Sidebar'
import { noticias, categorias, getNoticiasDestacadas, getNoticiasPorCategoria } from '@/lib/mock-data'

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function HomePage() {
  const destacadas = getNoticiasDestacadas()
  const noticiasRecientes = noticias.slice(0, 12)
  const deportes = getNoticiasPorCategoria('deportes')
  const politica = getNoticiasPorCategoria('politica')
  const cultura = [...getNoticiasPorCategoria('musica'), ...getNoticiasPorCategoria('eventos')]
  const turismo = getNoticiasPorCategoria('turismo')
  const empresa = getNoticiasPorCategoria('empresa')
  const comida = getNoticiasPorCategoria('comida')
  const educacion = getNoticiasPorCategoria('educacion')
  const personajes = getNoticiasPorCategoria('personajes')
  const masLeidas = [...noticias].sort((a, b) => b.vistas - a.vistas).slice(0, 5)

  return (
    <div className="min-h-screen bg-gray-50">
      <BreakingNews />
      <Header />
      <TrendingBar />

      <main>
        <motion.section
          className="py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                {destacadas[0] && (
                  <NewsCard noticia={destacadas[0]} variant="featured" />
                )}
              </div>
              <motion.div
                className="space-y-4"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
              >
                {destacadas.slice(1, 5).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} variant="horizontal" index={index} />
                ))}
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="py-8 bg-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              className="flex items-center justify-between mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-gray-900">Últimas noticias</h2>
              <motion.a
                href="/noticias"
                className="text-[#004B87] font-medium text-sm hover:underline flex items-center gap-1"
                whileHover={{ x: 5 }}
              >
                Ver todas
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </motion.a>
            </motion.div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="grid sm:grid-cols-2 gap-6">
                  {noticiasRecientes.slice(0, 8).map((noticia, index) => (
                    <NewsCard key={noticia.id} noticia={noticia} index={index} />
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <Sidebar />
                <motion.div
                  className="bg-gradient-to-br from-[#004B87] to-[#003366] rounded-2xl p-6 text-white"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <span>🔥</span> Más leídas
                  </h3>
                  <div className="space-y-3">
                    {masLeidas.map((noticia, index) => (
                      <motion.a
                        key={noticia.id}
                        href={`/noticia/${noticia.slug}`}
                        className="flex gap-3 group"
                        whileHover={{ x: 5 }}
                      >
                        <span className="text-2xl font-bold text-[#FFD700]">{index + 1}</span>
                        <div>
                          <p className="text-sm text-white/90 group-hover:text-[#FFD700] transition-colors line-clamp-2">{noticia.titulo}</p>
                          <span className="text-xs text-white/50">{noticia.vistas.toLocaleString()} vistas</span>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="py-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              className="flex items-center justify-between mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-gray-900">Explora por categoría</h2>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categorias.map((categoria, index) => (
                <CategoryCard
                  key={categoria.slug}
                  categoria={categoria}
                  count={getNoticiasPorCategoria(categoria.slug).length}
                  index={index}
                />
              ))}
            </div>
          </div>
        </motion.section>

        {deportes.length > 0 && (
          <motion.section
            className="py-12 bg-gradient-to-br from-green-700 via-emerald-700 to-green-800 relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute -top-20 -right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.15, 0.05] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-30" />

            <div className="max-w-7xl mx-auto px-4 relative">
              <motion.div
                className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    className="w-16 h-16 bg-white/15 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-lg"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <motion.span
                      className="text-4xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      ⚽
                    </motion.span>
                  </motion.div>
                  <div>
                    <h2 className="text-3xl font-bold text-white drop-shadow-lg">Arena Deportiva</h2>
                    <p className="text-white/70 text-sm">Toda la acción del deporte local y mundial</p>
                  </div>
                </div>
                <motion.a
                  href="/categoria/deportes"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/15 backdrop-blur-md text-white font-medium text-sm rounded-xl border border-white/20 hover:bg-white/25 transition-all"
                  whileHover={{ x: 5, scale: 1.02 }}
                >
                  Ver todas las noticias
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </motion.a>
              </motion.div>

              <div className="grid lg:grid-cols-4 gap-6 mb-8">
                <motion.div
                  className="lg:col-span-1 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                      <motion.div
                        className="w-2 h-2 bg-white rounded-full"
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    </div>
                    <span className="text-white font-bold text-sm">PRÓXIMO PARTIDO</span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                      <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-2 shadow-lg">
                        <span className="text-2xl">🟡</span>
                      </div>
                      <span className="text-white text-xs font-medium">Once Caldas</span>
                    </div>
                    <div className="text-center px-3">
                      <span className="text-white/60 text-xs block">VS</span>
                      <span className="text-white text-lg font-bold">SAB 15:00</span>
                    </div>
                    <div className="text-center">
                      <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-2 shadow-lg">
                        <span className="text-2xl">🔴</span>
                      </div>
                      <span className="text-white text-xs font-medium">D. Pereira</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-white/60 text-xs">📍 Estadio Palogrande</span>
                  </div>
                </motion.div>

                <motion.div
                  className="lg:col-span-1 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span>📊</span> Tabla de Posiciones
                  </h3>
                  <div className="space-y-2">
                    {[
                      { pos: 1, team: 'Atlético Nacional', pts: 42 },
                      { pos: 2, team: 'Millonarios', pts: 39 },
                      { pos: 3, team: 'Junior', pts: 36 },
                      { pos: 8, team: 'Once Caldas', pts: 28, highlight: true },
                    ].map((item) => (
                      <div key={item.pos} className={`flex items-center justify-between py-1.5 px-2 rounded-lg ${item.highlight ? 'bg-white/20' : ''}`}>
                        <div className="flex items-center gap-2">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${item.pos <= 3 ? 'bg-yellow-400 text-gray-900' : 'bg-white/20 text-white'}`}>
                            {item.pos}
                          </span>
                          <span className="text-white text-sm">{item.team}</span>
                        </div>
                        <span className="text-white font-bold text-sm">{item.pts}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  className="lg:col-span-2 grid grid-cols-2 gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  {[
                    { icon: '🏆', label: 'Liga BetPlay', value: 'Fecha 18' },
                    { icon: '⚽', label: 'Goles Local', value: '24' },
                    { icon: '🥅', label: 'Goles Visitante', value: '18' },
                    { icon: '📈', label: 'Racha', value: '3 victorias' },
                  ].map((stat) => (
                    <motion.div
                      key={stat.label}
                      className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 text-center"
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                    >
                      <span className="text-3xl mb-2 block">{stat.icon}</span>
                      <span className="text-white/70 text-xs block">{stat.label}</span>
                      <span className="text-white font-bold text-lg">{stat.value}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-white font-bold">🔥 Destacados</span>
                  <div className="flex-1 h-px bg-white/20" />
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {deportes.slice(0, 4).map((noticia, index) => (
                    <NewsCard key={noticia.id} noticia={noticia} index={index} />
                  ))}
                </div>
              </div>

              <motion.div
                className="flex flex-wrap items-center justify-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {['⚽ Fútbol', '🏀 Baloncesto', '🎾 Tenis', '🚴 Ciclismo', '🏊 Natación'].map((sport) => (
                  <motion.button
                    key={sport}
                    className="px-4 py-2 bg-white/10 backdrop-blur-md text-white text-sm rounded-full border border-white/20 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {sport}
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </motion.section>
        )}

        <motion.section
          className="py-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              className="bg-gradient-to-r from-[#004B87] to-[#003366] rounded-2xl p-8 md:p-12 text-white relative overflow-hidden"
              whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 75, 135, 0.25)" }}
            >
              <motion.div
                className="absolute -top-10 -right-10 w-40 h-40 bg-[#FFD700]/20 rounded-full blur-3xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.3, 0.2] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.15, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
                <motion.div
                  className="text-center md:text-left"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">Pregúntale a nuestra IA</h2>
                  <p className="text-white/80 max-w-md">
                    Nuestro asistente inteligente puede ayudarte a encontrar noticias, resolver dudas y mantenerte informado.
                  </p>
                </motion.div>
                <motion.a
                  href="/chat-ia"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD700] text-gray-900 font-semibold rounded-xl hover:bg-yellow-400 transition-colors shadow-lg"
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(255, 215, 0, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                  Chatear ahora
                </motion.a>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {comida.length > 0 && (
          <motion.section
            className="py-8 bg-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span>🍽️</span> Entre Platos - Gastronomía
                </h2>
                <motion.a
                  href="/categoria/comida"
                  className="text-[#004B87] font-medium text-sm hover:underline flex items-center gap-1"
                  whileHover={{ x: 5 }}
                >
                  Ver más
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </motion.a>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {comida.slice(0, 4).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} index={index} />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {politica.length > 0 && (
          <motion.section
            className="py-10 bg-gradient-to-br from-blue-800 via-indigo-800 to-blue-900 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="absolute -top-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <div className="max-w-7xl mx-auto px-4 relative">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🏛️</span>
                  </div>
                  La Corul - Política
                </h2>
                <motion.a
                  href="/categoria/politica"
                  className="text-white/80 font-medium text-sm hover:text-white flex items-center gap-1"
                  whileHover={{ x: 5 }}
                >
                  Ver más
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </motion.a>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {politica.slice(0, 4).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} index={index} />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {turismo.length > 0 && (
          <motion.section
            className="py-8 bg-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <motion.span
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ✈️
                  </motion.span>
                  Pasaporte Viajero - Turismo
                </h2>
                <motion.a
                  href="/categoria/turismo"
                  className="text-[#004B87] font-medium text-sm hover:underline flex items-center gap-1"
                  whileHover={{ x: 5 }}
                >
                  Ver más
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </motion.a>
              </motion.div>
              <div className="grid md:grid-cols-3 gap-6">
                {turismo.slice(0, 3).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} index={index} />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        <motion.section
          className="py-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                className="bg-gradient-to-br from-[#004B87] via-[#003d6e] to-[#002a4d] rounded-2xl p-8 text-white relative overflow-hidden"
                whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 75, 135, 0.4)" }}
                transition={{ duration: 0.3 }}
              >
                {/* Orbes animados de fondo */}
                <motion.div
                  className="absolute -top-16 -right-16 w-48 h-48 bg-[#FFD700]/25 rounded-full blur-3xl"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.25, 0.4, 0.25] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-12 -left-12 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl"
                  animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.25, 0.15] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                />
                <motion.div
                  className="absolute top-1/2 right-1/4 w-24 h-24 bg-purple-500/15 rounded-full blur-2xl"
                  animate={{ scale: [1, 1.4, 1], y: [-10, 10, -10] }}
                  transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
                />

                {/* Notas musicales flotantes */}
                <motion.div
                  className="absolute top-8 right-8 text-3xl opacity-20"
                  animate={{ y: [-5, 5, -5], rotate: [-10, 10, -10], opacity: [0.15, 0.3, 0.15] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🎵
                </motion.div>
                <motion.div
                  className="absolute top-16 right-20 text-2xl opacity-15"
                  animate={{ y: [5, -5, 5], rotate: [10, -10, 10], opacity: [0.1, 0.25, 0.1] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                >
                  🎶
                </motion.div>
                <motion.div
                  className="absolute bottom-20 right-12 text-xl opacity-20"
                  animate={{ y: [-8, 8, -8], x: [-3, 3, -3], opacity: [0.15, 0.3, 0.15] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                >
                  🎧
                </motion.div>
                <motion.div
                  className="absolute top-1/3 right-6 text-lg opacity-15"
                  animate={{ y: [3, -7, 3], rotate: [-5, 15, -5] }}
                  transition={{ duration: 4.5, repeat: Infinity, delay: 0.8 }}
                >
                  🎤
                </motion.div>

                {/* Disco de vinilo giratorio */}
                <motion.div
                  className="absolute -bottom-8 -right-8 w-32 h-32 opacity-10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="white" strokeWidth="1" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="32" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="24" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="8" fill="white" />
                  </svg>
                </motion.div>

                {/* Barras de ecualizador animadas */}
                <div className="absolute bottom-4 right-28 flex items-end gap-1 opacity-30">
                  {[0, 0.1, 0.2, 0.3, 0.4].map((delay, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-[#FFD700] rounded-full"
                      animate={{ height: [8, 20, 12, 24, 8] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay }}
                    />
                  ))}
                </div>

                {/* Ondas de sonido */}
                <div className="absolute top-6 left-1/2 opacity-10">
                  {[0, 0.3, 0.6].map((delay, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-16 h-16 border border-white rounded-full"
                      style={{ left: -32, top: -32 }}
                      animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay }}
                    />
                  ))}
                </div>

                {/* Contenido principal */}
                <div className="flex items-center gap-4 mb-5 relative z-10">
                  <motion.div
                    className="w-14 h-14 bg-gradient-to-br from-[#FFD700] to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    animate={{ boxShadow: ["0 10px 25px -5px rgba(255, 215, 0, 0.3)", "0 10px 25px -5px rgba(255, 215, 0, 0.5)", "0 10px 25px -5px rgba(255, 215, 0, 0.3)"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.svg
                      className="w-7 h-7 text-[#004B87]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </motion.svg>
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                      BC Radio
                      <motion.span
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full uppercase tracking-wide"
                        animate={{ opacity: [1, 0.6, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <span className="w-1.5 h-1.5 bg-white rounded-full" />
                        En Vivo
                      </motion.span>
                    </h3>
                    <p className="text-white/70 text-sm">La mejor música y noticias 24/7</p>
                  </div>
                </div>
                <p className="text-white/80 mb-6 relative z-10 leading-relaxed">
                  Sintoniza nuestra señal en vivo. Música, entretenimiento e información al instante desde Manizales para el mundo.
                </p>
                <div className="flex items-center gap-3 relative z-10">
                  <motion.a
                    href="http://localhost:3001"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD700] text-gray-900 font-bold rounded-xl hover:bg-yellow-400 transition-colors shadow-lg shadow-amber-500/25"
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 30px -10px rgba(255, 215, 0, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      <path d="M8 5v14l11-7z" />
                    </motion.svg>
                    Escuchar ahora
                  </motion.a>
                  <motion.div
                    className="flex items-center gap-1.5 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-xs text-white/70">98.5</span>
                    <span className="text-sm font-bold text-white">FM</span>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-8 text-white relative overflow-hidden"
                whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(245, 158, 11, 0.25)" }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                />
                <div className="flex items-center gap-3 mb-4 relative">
                  <motion.div
                    className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold">Fundación White</h3>
                    <p className="text-white/70 text-sm">Responsabilidad social</p>
                  </div>
                </div>
                <p className="text-white/80 mb-6 relative">
                  Conoce nuestros programas de impacto social y cómo estamos transformando la comunidad de Manizales.
                </p>
                <motion.a
                  href="https://fundacionwhite.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                  Conocer más
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {empresa.length > 0 && (
          <motion.section
            className="py-8 bg-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span>💼</span> Haciendo Empresa - Negocios
                </h2>
                <motion.a
                  href="/categoria/empresa"
                  className="text-[#004B87] font-medium text-sm hover:underline flex items-center gap-1"
                  whileHover={{ x: 5 }}
                >
                  Ver más
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </motion.a>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {empresa.slice(0, 4).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} index={index} />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {cultura.length > 0 && (
          <motion.section
            className="py-10 bg-gradient-to-br from-purple-700 via-fuchsia-700 to-pink-700 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"
              animate={{ scale: [1.2, 1, 1.2] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <div className="max-w-7xl mx-auto px-4 relative">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <motion.div
                    className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <span className="text-2xl">🎭</span>
                  </motion.div>
                  Cultura y Entretenimiento
                </h2>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cultura.slice(0, 4).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} index={index} />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {personajes.length > 0 && (
          <motion.section
            className="py-8 bg-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span>👥</span> Desde el Andén - Personajes
                </h2>
                <motion.a
                  href="/categoria/personajes"
                  className="text-[#004B87] font-medium text-sm hover:underline flex items-center gap-1"
                  whileHover={{ x: 5 }}
                >
                  Ver más
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </motion.a>
              </motion.div>
              <div className="grid md:grid-cols-2 gap-6">
                {personajes.slice(0, 2).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} variant="horizontal" index={index} />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {educacion.length > 0 && (
          <motion.section
            className="py-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <span>📚</span> Al Aula - Educación
                </h2>
                <motion.a
                  href="/categoria/educacion"
                  className="text-[#004B87] font-medium text-sm hover:underline flex items-center gap-1"
                  whileHover={{ x: 5 }}
                >
                  Ver más
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </motion.a>
              </motion.div>
              <div className="grid md:grid-cols-3 gap-6">
                {educacion.slice(0, 3).map((noticia, index) => (
                  <NewsCard key={noticia.id} noticia={noticia} index={index} />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        <motion.section
          className="py-10 bg-gray-900 relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '32px 32px'
            }}
          />
          <div className="max-w-4xl mx-auto px-4 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Mantente informado con BC Noticias
              </h2>
              <p className="text-white/70 mb-8 max-w-xl mx-auto">
                Suscríbete a nuestro boletín y recibe las noticias más importantes de Manizales directamente en tu correo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="flex-1 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#FFD700]"
                />
                <motion.button
                  className="px-6 py-3 bg-[#FFD700] text-gray-900 font-semibold rounded-xl hover:bg-yellow-400 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Suscribirse
                </motion.button>
              </div>
              <p className="text-white/50 text-xs mt-4">
                Al suscribirte aceptas recibir correos de BC Noticias. Puedes cancelar cuando quieras.
              </p>
            </motion.div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  )
}
