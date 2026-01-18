import express from 'express'
import { scrapeAndSave } from '../services/scraper'

const router = express.Router()

// Ejecutar scraper
router.post('/run', async (req, res) => {
  try {
    const { limit = 50 } = req.body

    if (limit > 100) {
      return res.status(400).json({ error: 'El límite máximo es 100 artículos' })
    }

    res.json({
      message: 'Scraper iniciado. Esto puede tomar varios minutos...',
      limit,
    })

    // Ejecutar en background
    scrapeAndSave(limit)
      .then((result) => {
        console.log(`Scraper completado: ${result.success} exitosos, ${result.errors} errores`)
      })
      .catch((error) => {
        console.error('Error en scraper:', error)
      })
  } catch (error: any) {
    console.error('Error starting scraper:', error)
    res.status(500).json({ error: 'Error al iniciar el scraper' })
  }
})

// Ejecutar scraper y esperar resultado (para testing)
router.post('/run-sync', async (req, res) => {
  try {
    const { limit = 10 } = req.body

    if (limit > 50) {
      return res.status(400).json({ error: 'El límite máximo para sync es 50 artículos' })
    }

    const result = await scrapeAndSave(limit)

    res.json({
      message: 'Scraper completado',
      success: result.success,
      errors: result.errors,
      total: result.success + result.errors,
    })
  } catch (error: any) {
    console.error('Error in scraper:', error)
    res.status(500).json({ error: 'Error al ejecutar el scraper' })
  }
})

export default router
