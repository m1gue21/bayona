import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

// Routers
import noticiasRouter from './routes/noticias'
import radioRouter from './routes/radio'
import chatRouter from './routes/chat'
import adminRouter from './routes/admin'
import scraperRouter from './routes/scraper'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'BC Noticias API is running' })
})

// Routes
app.use('/api/noticias', noticiasRouter)
app.use('/api/radio', radioRouter)
app.use('/api/chat', chatRouter)
app.use('/api/admin', adminRouter)
app.use('/api/scraper', scraperRouter)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`🚀 BC Noticias API running on http://localhost:${PORT}`)
})
