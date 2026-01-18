import express from 'express'
import OpenAI from 'openai'
import { PrismaClient } from '@prisma/client'
import { mockNoticias } from '../data/mockNoticias'

const router = express.Router()

// Intentar inicializar Prisma, pero usar mocks si falla
let prisma: PrismaClient | null = null
try {
  prisma = new PrismaClient()
} catch (error) {
  console.log('Prisma no disponible, usando datos mock')
}

// Inicializar OpenAI (se usará si está configurado, sino se puede usar una alternativa)
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

// Obtener historial de chats
router.get('/history', async (req, res) => {
  try {
    if (prisma) {
      try {
        const { userId, limit = 50 } = req.query
        const chats = await prisma.chat.findMany({
          where: userId ? { userId: userId as string } : undefined,
          take: Number(limit),
          orderBy: { createdAt: 'desc' },
        })
        return res.json(chats)
      } catch (error) {
        console.log('Error con Prisma, devolviendo array vacío')
      }
    }
    // Si no hay Prisma, devolver array vacío
    res.json([])
  } catch (error) {
    console.error('Error fetching chat history:', error)
    res.json([]) // Devolver array vacío en lugar de error
  }
})

// Enviar mensaje al chat IA
router.post('/message', async (req, res) => {
  try {
    const { message, userId, context } = req.body

    if (!message) {
      return res.status(400).json({ error: 'Mensaje requerido' })
    }

    // Obtener noticias recientes para contexto
    let noticias: any[] = []
    
    if (prisma) {
      try {
        noticias = await prisma.noticia.findMany({
          take: 10,
          orderBy: { createdAt: 'desc' },
          select: {
            titulo: true,
            resumen: true,
            categoria: true,
            contenido: true,
          },
        })
      } catch (error) {
        console.log('Error con Prisma, usando datos mock para contexto')
      }
    }
    
    // Si no hay noticias de la BD, usar mock
    if (noticias.length === 0) {
      noticias = mockNoticias.slice(0, 10).map(n => ({
        titulo: n.titulo,
        resumen: n.resumen,
        categoria: n.categoria,
        contenido: n.contenido,
      }))
    }

    // Construir contexto para la IA
    const contexto = noticias
      .map((n) => `- ${n.titulo}: ${n.resumen || n.contenido.substring(0, 200)}`)
      .join('\n')

    const prompt = `Eres un asistente virtual de BC Noticias, un portal de noticias de Manizales y Caldas, Colombia.

Contexto de noticias recientes:
${contexto}

Responde de manera amigable y profesional. Si la pregunta está relacionada con noticias, usa el contexto proporcionado. 
Si no tienes la información, sé honesto al respecto.

Usuario pregunta: ${message}`

    let respuesta = ''

    if (openai) {
      // Usar OpenAI si está configurado
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content:
              'Eres un asistente virtual de BC Noticias. Responde de manera amigable y profesional sobre noticias de Manizales y Caldas.',
          },
          { role: 'user', content: prompt },
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      respuesta = completion.choices[0]?.message?.content || 'Lo siento, no pude generar una respuesta.'
    } else {
      // Respuesta inteligente usando las noticias disponibles (sin OpenAI)
      const messageLower = message.toLowerCase()
      
      // Buscar noticias relevantes
      const noticiasRelevantes = noticias.filter(n => {
        const titulo = n.titulo?.toLowerCase() || ''
        const resumen = n.resumen?.toLowerCase() || ''
        const categoria = n.categoria?.toLowerCase() || ''
        return titulo.includes(messageLower) || 
               resumen.includes(messageLower) || 
               categoria.includes(messageLower) ||
               messageLower.includes(categoria)
      })

      if (noticiasRelevantes.length > 0) {
        const noticia = noticiasRelevantes[0]
        const contenidoTexto = typeof noticia.contenido === 'string' 
          ? noticia.contenido.replace(/<[^>]*>/g, '').substring(0, 300)
          : ''
        respuesta = `Según nuestras noticias, te puedo contar sobre: **${noticia.titulo}**\n\n${noticia.resumen || contenidoTexto || 'Puedes encontrar más información en nuestras noticias.'}\n\nPuedes leer la noticia completa en la categoría ${noticia.categoria}.`
      } else if (messageLower.includes('noticia') || messageLower.includes('última') || messageLower.includes('reciente')) {
        const ultimaNoticia = noticias[0]
        const contenidoTexto = typeof ultimaNoticia.contenido === 'string'
          ? ultimaNoticia.contenido.replace(/<[^>]*>/g, '').substring(0, 300)
          : ''
        respuesta = `La noticia más reciente es: **${ultimaNoticia.titulo}**\n\n${ultimaNoticia.resumen || contenidoTexto || 'Puedes encontrar más información en nuestras noticias.'}\n\nTenemos noticias sobre: ${[...new Set(noticias.map(n => n.categoria))].join(', ')}.`
      } else {
        const categoriasUnicas = [...new Set(noticias.map(n => n.categoria))]
        respuesta = `Hola, soy el asistente de BC Noticias. Puedo ayudarte con información sobre nuestras noticias de Manizales y Caldas.\n\nTenemos noticias en las siguientes categorías: ${categoriasUnicas.join(', ')}.\n\n¿Sobre qué categoría te gustaría saber más?\n\nPrueba preguntando sobre: deportes, comida, eventos, política, turismo, o cualquier otra categoría.\n\n(Nota: Para respuestas más avanzadas con IA real, configura OPENAI_API_KEY)`
      }
    }

    // Guardar el chat en la base de datos (si está disponible)
    if (userId && prisma) {
      try {
        await prisma.chat.create({
          data: {
            userId,
            pregunta: message,
            respuesta,
            contexto: JSON.stringify(noticias.map((n) => ({ id: n.titulo }))),
          },
        })
      } catch (error) {
        console.log('No se pudo guardar en BD, pero el chat funcionó')
      }
    }

    res.json({
      respuesta,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error in chat:', error)
    res.status(500).json({ error: 'Error al procesar el mensaje' })
  }
})

export default router
