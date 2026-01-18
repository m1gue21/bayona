import request from 'supertest'
import express from 'express'
import noticiasRouter from '../../routes/noticias'
import { PrismaClient } from '@prisma/client'

const app = express()
app.use(express.json())
app.use('/api/noticias', noticiasRouter)

jest.mock('@prisma/client', () => {
  const mockPrisma = {
    noticia: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
    },
  }
  return {
    PrismaClient: jest.fn(() => mockPrisma),
  }
})

describe('Noticias Routes', () => {
  let prisma: any

  beforeEach(() => {
    prisma = new PrismaClient()
    jest.clearAllMocks()
  })

  describe('GET /api/noticias', () => {
    it('should return list of noticias', async () => {
      const mockNoticias = [
        {
          id: '1',
          titulo: 'Test Noticia',
          contenido: 'Contenido de prueba',
          categoria: 'deportes',
          slug: 'test-noticia',
          publicado: true,
          createdAt: new Date(),
        },
      ]

      ;(prisma.noticia.findMany as jest.Mock).mockResolvedValueOnce(mockNoticias)

      const response = await request(app)
        .get('/api/noticias')
        .expect(200)

      expect(response.body).toHaveLength(1)
      expect(response.body[0].titulo).toBe('Test Noticia')
    })

    it('should filter by categoria', async () => {
      const mockNoticias = [
        {
          id: '1',
          titulo: 'Noticia Deportes',
          categoria: 'deportes',
          slug: 'noticia-deportes',
        },
      ]

      ;(prisma.noticia.findMany as jest.Mock).mockResolvedValueOnce(mockNoticias)

      const response = await request(app)
        .get('/api/noticias?categoria=deportes')
        .expect(200)

      expect(prisma.noticia.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { categoria: 'deportes' },
        })
      )
    })

    it('should handle errors', async () => {
      ;(prisma.noticia.findMany as jest.Mock).mockRejectedValueOnce(new Error('Database error'))

      const response = await request(app)
        .get('/api/noticias')
        .expect(500)

      expect(response.body).toHaveProperty('error')
    })
  })

  describe('GET /api/noticias/:id', () => {
    it('should return a single noticia', async () => {
      const mockNoticia = {
        id: '1',
        titulo: 'Test Noticia',
        contenido: 'Contenido completo',
        categoria: 'deportes',
        slug: 'test-noticia',
      }

      ;(prisma.noticia.findUnique as jest.Mock).mockResolvedValueOnce(mockNoticia)

      const response = await request(app)
        .get('/api/noticias/1')
        .expect(200)

      expect(response.body.titulo).toBe('Test Noticia')
    })

    it('should return 404 if noticia not found', async () => {
      ;(prisma.noticia.findUnique as jest.Mock).mockResolvedValueOnce(null)

      const response = await request(app)
        .get('/api/noticias/999')
        .expect(404)

      expect(response.body).toHaveProperty('error')
    })
  })
})
