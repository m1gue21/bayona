import request from 'supertest'
import express from 'express'
import chatRouter from '../../routes/chat'

const app = express()
app.use(express.json())
app.use('/api/chat', chatRouter)

describe('Chat API Routes', () => {
  describe('POST /api/chat/message', () => {
    it('debe devolver un error si no se proporciona mensaje', async () => {
      const response = await request(app)
        .post('/api/chat/message')
        .send({})

      expect(response.status).toBe(400)
      expect(response.body.error).toBe('Mensaje requerido')
    })

    it('debe procesar un mensaje correctamente', async () => {
      const response = await request(app)
        .post('/api/chat/message')
        .send({ message: 'Hola' })

      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty('respuesta')
      expect(response.body).toHaveProperty('timestamp')
    })

    it('debe responder sobre noticias cuando se pregunta', async () => {
      const response = await request(app)
        .post('/api/chat/message')
        .send({ message: 'noticias de deportes' })

      expect(response.status).toBe(200)
      expect(response.body.respuesta).toBeTruthy()
    })

    it('debe aceptar userId opcional', async () => {
      const response = await request(app)
        .post('/api/chat/message')
        .send({ 
          message: 'Hola',
          userId: 'test-user-123'
        })

      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty('respuesta')
    })
  })

  describe('GET /api/chat/history', () => {
    it('debe devolver un array de historial', async () => {
      const response = await request(app)
        .get('/api/chat/history')

      expect(response.status).toBe(200)
      expect(Array.isArray(response.body)).toBe(true)
    })

    it('debe aceptar parámetros de query opcionales', async () => {
      const response = await request(app)
        .get('/api/chat/history?userId=test&limit=10')

      expect(response.status).toBe(200)
      expect(Array.isArray(response.body)).toBe(true)
    })
  })
})
