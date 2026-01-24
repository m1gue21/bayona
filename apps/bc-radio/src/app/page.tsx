'use client'

import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import RadioPlayer from '@/components/RadioPlayer'
import { useRadioPlayer } from '@/hooks/useRadioPlayer'

const programacion = [
  { hora: '06:00 - 09:00', programa: 'Buenos Días Manizales', locutor: 'Carlos Restrepo', icono: '☀️' },
  { hora: '09:00 - 12:00', programa: 'Mañana Activa', locutor: 'María González', icono: '🎵' },
  { hora: '12:00 - 14:00', programa: 'Mediodía Informativo', locutor: 'Andrés Mejía', icono: '📰' },
  { hora: '14:00 - 17:00', programa: 'Tarde Musical', locutor: 'Laura Díaz', icono: '🎶' },
  { hora: '17:00 - 19:00', programa: 'Noticias de la Tarde', locutor: 'Felipe Castro', icono: '📻' },
  { hora: '19:00 - 22:00', programa: 'Noche Tropical', locutor: 'Sandra López', icono: '🌙' },
  { hora: '22:00 - 06:00', programa: 'AutoDJ - Música 24/7', locutor: 'Sistema Automático', icono: '🤖' },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function RadioPage() {
  const {
    isPlaying,
    volume,
    metadata,
    stats,
    isLoading,
    play,
    stop,
    setVolume,
  } = useRadioPlayer()

  const formatTrackInfo = () => {
    if (isLoading) return 'Cargando...'
    if (!metadata) return 'BC Radio Online'
    if (metadata.artist && metadata.title) {
      return `${metadata.artist} - ${metadata.title}`
    }
    if (metadata.title) return metadata.title
    return 'BC Radio Online'
  }

  const isLive = metadata?.is_live ?? false
  const listeners = stats?.listeners ?? 0
  const streamOnline = stats?.stream_status === 'online'

  return (
    <div className="min-h-screen bg-gray-50">
      <Header listeners={listeners} isOnline={streamOnline} />

      <section className="relative bg-gradient-to-br from-[#004B87] via-[#003d6e] to-[#002a4d] text-white py-20 md:py-32 overflow-hidden">
        {/* Patrón de puntos de fondo */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        {/* Orbes animados principales */}
        <motion.div
          className="absolute -top-32 -left-32 w-96 h-96 bg-[#FFD700]/25 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-cyan-400/15 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/4 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl"
          animate={{ scale: [1, 1.4, 1], x: [-20, 20, -20] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-20 right-1/3 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl"
          animate={{ y: [-30, 30, -30], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Disco de vinilo grande giratorio - izquierda */}
        <motion.div
          className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.08]"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle cx="100" cy="100" r="98" fill="none" stroke="white" strokeWidth="2" />
            <circle cx="100" cy="100" r="85" fill="none" stroke="white" strokeWidth="1" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="55" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="25" fill="none" stroke="white" strokeWidth="1" />
            <circle cx="100" cy="100" r="12" fill="white" />
          </svg>
        </motion.div>

        {/* Disco de vinilo mediano - derecha */}
        <motion.div
          className="absolute -right-10 bottom-10 w-56 h-56 opacity-[0.06]"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle cx="100" cy="100" r="98" fill="none" stroke="white" strokeWidth="2" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="1" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="15" fill="white" />
          </svg>
        </motion.div>

        {/* Notas musicales flotantes */}
        <motion.div
          className="absolute top-16 left-[15%] text-6xl opacity-[0.12]"
          animate={{ y: [-10, 15, -10], rotate: [-15, 15, -15], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🎵
        </motion.div>
        <motion.div
          className="absolute top-32 right-[20%] text-5xl opacity-[0.10]"
          animate={{ y: [10, -15, 10], rotate: [10, -10, 10], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
        >
          🎶
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-[25%] text-4xl opacity-[0.10]"
          animate={{ y: [-8, 12, -8], x: [-5, 5, -5], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
        >
          🎧
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-[10%] text-5xl opacity-[0.08]"
          animate={{ y: [5, -10, 5], rotate: [-5, 20, -5] }}
          transition={{ duration: 5.5, repeat: Infinity, delay: 0.8 }}
        >
          🎤
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-[30%] text-4xl opacity-[0.10]"
          animate={{ y: [-12, 8, -12], rotate: [5, -15, 5] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
        >
          📻
        </motion.div>
        <motion.div
          className="absolute top-40 left-[40%] text-3xl opacity-[0.08]"
          animate={{ y: [8, -8, 8], x: [5, -5, 5] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 2 }}
        >
          🎹
        </motion.div>

        {/* Ondas de sonido expandiéndose - izquierda */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-[0.08]">
          {[0, 0.4, 0.8, 1.2].map((delay, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 border-2 border-white rounded-full"
              style={{ left: -64, top: -64 }}
              animate={{ scale: [1, 3], opacity: [0.4, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay }}
            />
          ))}
        </div>

        {/* Ondas de sonido expandiéndose - derecha */}
        <div className="absolute right-20 top-1/3 opacity-[0.06]">
          {[0, 0.5, 1].map((delay, i) => (
            <motion.div
              key={i}
              className="absolute w-24 h-24 border border-white rounded-full"
              style={{ left: -48, top: -48 }}
              animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay }}
            />
          ))}
        </div>

        {/* Barras de ecualizador - izquierda */}
        <div className="absolute left-[8%] bottom-24 flex items-end gap-1.5 opacity-20">
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((delay, i) => (
            <motion.div
              key={i}
              className="w-2 bg-[#FFD700] rounded-full"
              animate={{ height: [12, 40, 20, 50, 12] }}
              transition={{ duration: 1.5, repeat: Infinity, delay }}
            />
          ))}
        </div>

        {/* Barras de ecualizador - derecha */}
        <div className="absolute right-[8%] top-24 flex items-end gap-1.5 opacity-15">
          {[0.3, 0.2, 0.1, 0, 0.4, 0.5].map((delay, i) => (
            <motion.div
              key={i}
              className="w-1.5 bg-white rounded-full"
              animate={{ height: [8, 30, 15, 35, 8] }}
              transition={{ duration: 1.2, repeat: Infinity, delay }}
            />
          ))}
        </div>

        {/* Líneas de frecuencia decorativas */}
        <div className="absolute bottom-0 left-0 right-0 h-24 opacity-[0.05] overflow-hidden">
          <svg viewBox="0 0 1200 100" className="w-full h-full" preserveAspectRatio="none">
            <motion.path
              d="M0 50 Q 150 20, 300 50 T 600 50 T 900 50 T 1200 50"
              fill="none"
              stroke="white"
              strokeWidth="2"
              animate={{ d: [
                "M0 50 Q 150 20, 300 50 T 600 50 T 900 50 T 1200 50",
                "M0 50 Q 150 80, 300 50 T 600 50 T 900 50 T 1200 50",
                "M0 50 Q 150 20, 300 50 T 600 50 T 900 50 T 1200 50"
              ]}}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.path
              d="M0 60 Q 200 30, 400 60 T 800 60 T 1200 60"
              fill="none"
              stroke="white"
              strokeWidth="1"
              animate={{ d: [
                "M0 60 Q 200 30, 400 60 T 800 60 T 1200 60",
                "M0 60 Q 200 90, 400 60 T 800 60 T 1200 60",
                "M0 60 Q 200 30, 400 60 T 800 60 T 1200 60"
              ]}}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            />
          </svg>
        </div>

        {/* Partículas brillantes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${15 + i * 10}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div
              className="flex justify-center mb-8"
              variants={fadeInUp}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="relative flex h-2.5 w-2.5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${streamOnline ? 'bg-green-400' : 'bg-red-400'} opacity-75`}></span>
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${streamOnline ? 'bg-green-500' : 'bg-red-500'}`}></span>
                </span>
                <span className="text-sm font-medium text-white">
                  {isLive ? 'DJ en vivo ahora' : 'Streaming 24/7'}
                </span>
              </div>
            </motion.div>

            <motion.div
              className="relative mb-6"
              variants={fadeInUp}
            >
              {/* Glow effect behind title */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-[#FFD700]/30 blur-3xl rounded-full"
                animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <h1 className="relative text-5xl md:text-6xl lg:text-8xl font-black tracking-tight">
                <span className="bg-gradient-to-r from-white via-white to-[#FFD700] bg-clip-text text-transparent drop-shadow-2xl">
                  BC Radio
                </span>
              </h1>
            </motion.div>

            <motion.div
              className="flex items-center justify-center gap-3 mb-6"
              variants={fadeInUp}
            >
              <motion.div
                className="h-px w-12 bg-gradient-to-r from-transparent to-[#FFD700]"
                animate={{ width: [48, 64, 48] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <p className="text-xl md:text-2xl text-[#FFD700] font-semibold tracking-wide">
                La voz de Manizales
              </p>
              <motion.div
                className="h-px w-12 bg-gradient-to-l from-transparent to-[#FFD700]"
                animate={{ width: [48, 64, 48] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            <motion.p
              className="text-lg md:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed"
              variants={fadeInUp}
            >
              Música, noticias y entretenimiento las 24 horas. Conecta con la mejor señal del eje cafetero.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-4 items-center"
              variants={fadeInUp}
            >
              <motion.button
                onClick={isPlaying ? stop : play}
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#FFD700] to-amber-400 text-gray-900 font-bold text-lg rounded-2xl shadow-xl shadow-amber-500/30"
                whileHover={{ scale: 1.05, boxShadow: "0 25px 35px -5px rgba(255, 215, 0, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-400 to-[#FFD700] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                />
                {isPlaying ? (
                  <>
                    <motion.svg
                      className="w-7 h-7 relative z-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </motion.svg>
                    <span className="relative z-10">Pausar</span>
                  </>
                ) : (
                  <>
                    <motion.svg
                      className="w-7 h-7 relative z-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <path d="M8 5v14l11-7z" />
                    </motion.svg>
                    <span className="relative z-10">Escuchar ahora</span>
                  </>
                )}
              </motion.button>

              <motion.a
                href="#programacion"
                className="inline-flex items-center gap-2 px-8 py-5 bg-white/10 backdrop-blur-md text-white font-bold rounded-2xl border border-white/25 hover:bg-white/20 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ver programación
              </motion.a>

              <motion.div
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-white/70 text-sm">98.5</span>
                <span className="text-white font-bold">FM</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          className="grid lg:grid-cols-3 gap-8"
          id="reproductor"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="lg:col-span-2">
            <RadioPlayer
              isPlaying={isPlaying}
              volume={volume}
              trackInfo={formatTrackInfo()}
              albumCover={metadata?.cover}
              isLive={isLive}
              onPlay={play}
              onStop={stop}
              onVolumeChange={setVolume}
            />

            {stats && (
              <motion.div
                className="mt-6 grid grid-cols-3 gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {[
                  { value: stats.listeners, label: 'Oyentes ahora' },
                  { value: stats.peak_listeners, label: 'Máximo hoy' },
                  { value: stats.bitrate, label: 'kbps calidad' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="bg-white rounded-xl p-5 shadow-sm text-center border border-gray-100"
                    whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 75, 135, 0.1)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <p className="text-3xl font-bold text-[#004B87]">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.div
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              whileHover={{ y: -3, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            >
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Sobre BC Radio
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                BC Radio es la estación de radio online de Manizales, Caldas. Transmitimos las 24 horas del día con la mejor música, noticias locales y entretenimiento para toda la región del eje cafetero.
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-r from-[#004B87] to-[#003366] rounded-xl p-6 text-white overflow-hidden relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <h3 className="font-bold mb-3 flex items-center gap-2 relative z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                BC Noticias
              </h3>
              <p className="text-white/80 text-sm mb-4 relative z-10">
                Mantente informado con las últimas noticias de Manizales y Caldas.
              </p>
              <motion.a
                href="http://localhost:3000"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFD700] text-gray-900 font-semibold rounded-lg text-sm relative z-10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ir a Noticias
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.a>
            </motion.div>

            <motion.div
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              whileHover={{ y: -3, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            >
              <h3 className="font-bold text-gray-900 mb-4">Características</h3>
              <div className="space-y-3">
                {[
                  { icon: '⏰', text: 'Streaming 24/7' },
                  { icon: '🆓', text: 'Totalmente gratis' },
                  { icon: '📱', text: 'Compatible con todos los dispositivos' },
                  { icon: '🎵', text: 'Alta calidad de audio' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 text-sm text-gray-600"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <section className="mt-16" id="programacion">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Programación</h2>
            <p className="text-gray-600">Conoce nuestra parrilla de programas diarios</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {programacion.map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 group cursor-pointer"
                variants={fadeInUp}
                whileHover={{
                  y: -5,
                  boxShadow: "0 20px 25px -5px rgba(0, 75, 135, 0.1)",
                  borderColor: "#004B87"
                }}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-[#004B87]/10 to-[#004B87]/5 rounded-xl flex items-center justify-center text-2xl"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {item.icono}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-[#004B87] transition-colors">{item.programa}</h3>
                    <p className="text-sm text-gray-500">{item.locutor}</p>
                    <p className="text-xs text-[#004B87] font-medium mt-1">{item.hora}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <motion.section
          className="mt-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="bg-gradient-to-r from-[#004B87] to-[#003366] rounded-2xl p-8 md:p-12 text-white overflow-hidden relative"
            whileHover={{ scale: 1.01 }}
          >
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700]/10 rounded-full blur-3xl"
              animate={{
                x: [0, 20, 0],
                y: [0, -20, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">¿Tienes algo que contar?</h2>
                <p className="text-white/80 max-w-md">
                  Usa nuestro Chat IA en BC Noticias para hacer preguntas y mantenerte informado.
                </p>
              </div>
              <motion.a
                href="http://localhost:3000/chat-ia"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD700] text-gray-900 font-semibold rounded-xl shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                Ir al Chat IA
              </motion.a>
            </div>
          </motion.div>
        </motion.section>
      </main>

      <Footer />
    </div>
  )
}
