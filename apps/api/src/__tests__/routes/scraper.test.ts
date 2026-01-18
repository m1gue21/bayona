import request from 'supertest'
import express from 'express'
import scraperRouter from '../../routes/scraper'
import * as scraperService from '../../services/scraper'

const app = express()
app.use(express.json())
app.use('/api/scraper', scraperRouter)

jest.mock('../../services/scraper')

describe('Scraper Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/scraper/run', () => {
    it('should start scraper in background', async () => {
      const mockScrape = jest.spyOn(scraperService, 'scrapeAndSave').mockResolvedValue({
        success: 10,
        errors: 0,
      })

      const response = await request(app)
        .post('/api/scraper/run')
        .send({ limit: 50 })
        .expect(200)

      expect(response.body).toHaveProperty('message')
      expect(response.body.limit).toBe(50)
    })

    it('should reject limit over 100', async () => {
      const response = await request(app)
        .post('/api/scraper/run')
        .send({ limit: 150 })
        .expect(400)

      expect(response.body).toHaveProperty('error')
    })
  })

  describe('POST /api/scraper/run-sync', () => {
    it('should run scraper synchronously', async () => {
      const mockScrape = jest.spyOn(scraperService, 'scrapeAndSave').mockResolvedValue({
        success: 10,
        errors: 2,
      })

      const response = await request(app)
        .post('/api/scraper/run-sync')
        .send({ limit: 10 })
        .expect(200)

      expect(response.body.success).toBe(10)
      expect(response.body.errors).toBe(2)
      expect(mockScrape).toHaveBeenCalledWith(10)
    })

    it('should reject limit over 50 for sync', async () => {
      const response = await request(app)
        .post('/api/scraper/run-sync')
        .send({ limit: 100 })
        .expect(400)

      expect(response.body).toHaveProperty('error')
    })
  })
})
