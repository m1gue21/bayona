'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { config } from '@/lib/config'
import { radioAPI } from '@/lib/api'
import type { RadioMetadata, RadioStats, RadioStatus } from '@/types/api'

interface UseRadioPlayerReturn {
  isPlaying: boolean
  volume: number
  metadata: RadioMetadata | null
  stats: RadioStats | null
  status: RadioStatus | null
  isLoading: boolean
  error: string | null
  play: () => void
  stop: () => void
  setVolume: (value: number) => void
}

export function useRadioPlayer(): UseRadioPlayerReturn {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(70)
  const [metadata, setMetadata] = useState<RadioMetadata | null>(null)
  const [stats, setStats] = useState<RadioStats | null>(null)
  const [status, setStatus] = useState<RadioStatus | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio()
      audioRef.current.volume = volume / 100
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [])

  const fetchMetadata = useCallback(async () => {
    try {
      const data = await radioAPI.getMetadata()
      setMetadata(data)
      setError(null)
    } catch {
      setError('Error al cargar metadata')
    }
  }, [])

  const fetchStats = useCallback(async () => {
    try {
      const data = await radioAPI.getStats()
      setStats(data)
    } catch {
      console.error('Error fetching stats')
    }
  }, [])

  const fetchStatus = useCallback(async () => {
    try {
      const data = await radioAPI.getStatus()
      setStatus(data)
    } catch {
      console.error('Error fetching status')
    }
  }, [])

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true)
      await Promise.all([fetchMetadata(), fetchStats(), fetchStatus()])
      setIsLoading(false)
    }

    loadInitialData()

    const metadataInterval = setInterval(fetchMetadata, config.metadataPollingInterval)
    const statsInterval = setInterval(fetchStats, config.statsPollingInterval)

    return () => {
      clearInterval(metadataInterval)
      clearInterval(statsInterval)
    }
  }, [fetchMetadata, fetchStats, fetchStatus])

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.src = `${config.streamUrl}?t=${Date.now()}`
      audioRef.current.play().catch(() => {
        setError('Error al reproducir')
      })
      setIsPlaying(true)
    }
  }, [])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
      setIsPlaying(false)
    }
  }, [])

  const setVolume = useCallback((value: number) => {
    const clampedValue = Math.max(0, Math.min(100, value))
    setVolumeState(clampedValue)
    if (audioRef.current) {
      audioRef.current.volume = clampedValue / 100
    }
  }, [])

  return {
    isPlaying,
    volume,
    metadata,
    stats,
    status,
    isLoading,
    error,
    play,
    stop,
    setVolume,
  }
}
