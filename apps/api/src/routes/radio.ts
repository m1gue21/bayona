import express from 'express'

const router = express.Router()

// Estado del streaming
router.get('/status', (req, res) => {
  res.json({
    status: 'live',
    title: 'BC Radio Online',
    subtitle: 'Bese la Radio - Streaming 24/7',
    listeners: 0, // Se integrará con el streaming real
    streamUrl: process.env.STREAM_URL || '/api/radio/stream',
  })
})

// URL del stream (esto se configurará con el servicio de streaming real)
router.get('/stream', (req, res) => {
  // Aquí se integrará el streaming real (Icecast, Shoutcast, etc.)
  res.status(200).json({
    message: 'Stream endpoint - Se integrará con el servicio de streaming',
    streamUrl: process.env.STREAM_URL,
  })
})

// Playlist actual
router.get('/playlist', (req, res) => {
  res.json({
    currentTrack: 'BC Radio Online - Streaming 24/7',
    nextTracks: [],
    history: [],
  })
})

export default router
