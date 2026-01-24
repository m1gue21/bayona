'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface RadioPlayerProps {
  isPlaying: boolean
  volume: number
  trackInfo: string
  albumCover?: string
  isLive: boolean
  onPlay: () => void
  onStop: () => void
  onVolumeChange: (value: number) => void
}

export default function RadioPlayer({
  isPlaying,
  volume,
  trackInfo,
  albumCover,
  isLive,
  onPlay,
  onStop,
  onVolumeChange,
}: RadioPlayerProps) {
  const [showVolume, setShowVolume] = useState(false)

  const togglePlay = () => {
    if (isPlaying) {
      onStop()
    } else {
      onPlay()
    }
  }

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 75, 135, 0.15)" }}
    >
      <div className="relative h-48 md:h-64 bg-gradient-to-br from-[#004B87] via-[#003366] to-[#002244] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
          animate={{
            opacity: isPlaying ? [0.4, 0.6, 0.4] : 0.4
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute -top-10 -right-10 w-40 h-40 bg-[#FFD700]/20 rounded-full blur-3xl"
          animate={{
            scale: isPlaying ? [1, 1.3, 1] : 1,
            opacity: isPlaying ? [0.2, 0.4, 0.2] : 0.2
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
          animate={{
            scale: isPlaying ? [1.2, 1, 1.2] : 1,
            opacity: isPlaying ? [0.1, 0.2, 0.1] : 0.1
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {albumCover ? (
          <motion.img
            src={albumCover}
            alt="Album cover"
            className="w-full h-full object-cover opacity-30"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20"
              animate={{
                scale: isPlaying ? [1, 1.05, 1] : 1,
                boxShadow: isPlaying
                  ? ["0 0 0 0 rgba(255,215,0,0)", "0 0 0 20px rgba(255,215,0,0.1)", "0 0 0 0 rgba(255,215,0,0)"]
                  : "none"
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <svg className="w-12 h-12 md:w-16 md:h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </motion.div>
          </div>
        )}

        <AnimatePresence>
          {isPlaying && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-end gap-1 h-16">
                {[...Array(7)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 bg-[#FFD700] rounded-full"
                    animate={{
                      height: [12, 24 + Math.random() * 24, 12]
                    }}
                    transition={{
                      duration: 0.4 + Math.random() * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="flex items-center gap-2">
            <AnimatePresence>
              {isLive && (
                <motion.span
                  className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <motion.span
                    className="w-2 h-2 bg-white rounded-full"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  EN VIVO
                </motion.span>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {isPlaying && (
                <motion.span
                  className="px-3 py-1 bg-[#FFD700] text-gray-900 text-xs font-medium rounded-full"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  Reproduciendo
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
          <p className="text-white/70 text-sm mb-1">Ahora sonando</p>
          <motion.h3
            className="text-white text-xl md:text-2xl font-bold truncate"
            key={trackInfo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {trackInfo}
          </motion.h3>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <motion.button
              onClick={togglePlay}
              className="w-16 h-16 bg-gradient-to-br from-[#004B87] to-[#003366] rounded-full flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1, boxShadow: "0 20px 25px -5px rgba(0, 75, 135, 0.3)" }}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait">
                {isPlaying ? (
                  <motion.svg
                    key="pause"
                    className="w-7 h-7 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="play"
                    className="w-7 h-7 text-white ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path d="M8 5v14l11-7z" />
                  </motion.svg>
                )}
              </AnimatePresence>
            </motion.button>
            <div>
              <motion.p
                className="font-semibold text-gray-900"
                key={isPlaying ? 'playing' : 'paused'}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {isPlaying ? 'Reproduciendo' : 'Pausado'}
              </motion.p>
              <p className="text-sm text-gray-500">BC Radio • Streaming 24/7</p>
            </div>
          </div>

          <div className="relative">
            <motion.button
              onClick={() => setShowVolume(!showVolume)}
              className="p-3 hover:bg-gray-100 rounded-full transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {volume === 0 ? (
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              ) : volume < 50 ? (
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              )}
            </motion.button>

            <AnimatePresence>
              {showVolume && (
                <motion.div
                  className="absolute bottom-full right-0 mb-2 p-4 bg-white rounded-xl shadow-xl border border-gray-100"
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => onVolumeChange(Number(e.target.value))}
                      className="w-28 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #004B87 0%, #004B87 ${volume}%, #e5e7eb ${volume}%, #e5e7eb 100%)`
                      }}
                    />
                    <span className="text-sm font-medium text-gray-700 w-10">{volume}%</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#004B87] to-[#FFD700] rounded-full"
                animate={{
                  width: isPlaying ? "100%" : "0%",
                  opacity: isPlaying ? [0.7, 1, 0.7] : 0
                }}
                transition={{
                  width: { duration: 0.3 },
                  opacity: { duration: 1.5, repeat: Infinity }
                }}
              />
            </div>
            <motion.span
              className="text-xs text-[#004B87] font-bold px-2 py-1 bg-[#004B87]/10 rounded"
              animate={{
                scale: isPlaying ? [1, 1.05, 1] : 1
              }}
              transition={{
                duration: 1,
                repeat: Infinity
              }}
            >
              LIVE
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
