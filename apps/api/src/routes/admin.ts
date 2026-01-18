import express from 'express'
import { PrismaClient } from '@prisma/client'

const router = express.Router()

// Intentar inicializar Prisma, pero usar fallback si falla
let prisma: PrismaClient | null = null
try {
  prisma = new PrismaClient()
} catch (error) {
  console.log('Prisma no disponible en admin, algunas funciones estarán limitadas')
}

// Middleware de autenticación (básico por ahora)
const authenticateAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  // TODO: Implementar autenticación real
  const token = req.headers.authorization

  if (!token) {
    return res.status(401).json({ error: 'No autorizado' })
  }

  // Por ahora, solo verificamos que exista el token
  // En producción, validar JWT o sesión
  next()
}

// Panel de administración - Dashboard
router.get('/dashboard', authenticateAdmin, async (req, res) => {
  try {
    if (!prisma) {
      return res.json({
        estadisticas: {
          totalNoticias: 0,
          totalUsuarios: 0,
          totalChats: 0,
          noticiasPorCategoria: [],
          mensaje: 'Base de datos no configurada. Usando datos mock.',
        },
      })
    }

    const [totalNoticias, totalUsuarios, totalChats, noticiasPorCategoria] = await Promise.all([
      prisma.noticia.count(),
      prisma.usuario.count(),
      prisma.chat.count(),
      prisma.noticia.groupBy({
        by: ['categoria'],
        _count: true,
      }),
    ])

    res.json({
      estadisticas: {
        totalNoticias,
        totalUsuarios,
        totalChats,
        noticiasPorCategoria,
      },
    })
  } catch (error) {
    console.error('Error fetching dashboard:', error)
    res.status(500).json({ error: 'Error al obtener estadísticas' })
  }
})

// Crear nueva noticia (Constructor Automático con IA)
router.post('/noticias', authenticateAdmin, async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ 
        error: 'Base de datos no configurada. Configura PostgreSQL para crear noticias.' 
      })
    }

    const {
      titulo,
      contenido,
      resumen,
      categoria,
      autorId,
      imagenes,
      videos,
      referencias,
      enlacesRelacionados,
    } = req.body

    // TODO: Integrar IA para generar contenido automáticamente si no se proporciona

    const noticia = await prisma.noticia.create({
      data: {
        titulo,
        contenido,
        resumen,
        categoria,
        autorId,
        imagenes: imagenes || [],
        videos: videos || [],
        referencias: referencias || [],
        enlacesRelacionados: enlacesRelacionados || [],
        publicado: true,
      },
      include: {
        autor: true,
      },
    })

    res.status(201).json(noticia)
  } catch (error) {
    console.error('Error creating noticia:', error)
    res.status(500).json({ error: 'Error al crear noticia' })
  }
})

// Actualizar noticia
router.put('/noticias/:id', authenticateAdmin, async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ 
        error: 'Base de datos no configurada' 
      })
    }

    const { id } = req.params
    const data = req.body

    const noticia = await prisma.noticia.update({
      where: { id },
      data,
    })

    res.json(noticia)
  } catch (error) {
    console.error('Error updating noticia:', error)
    res.status(500).json({ error: 'Error al actualizar noticia' })
  }
})

// Eliminar noticia
router.delete('/noticias/:id', authenticateAdmin, async (req, res) => {
  try {
    if (!prisma) {
      return res.status(503).json({ 
        error: 'Base de datos no configurada' 
      })
    }

    const { id } = req.params

    await prisma.noticia.delete({
      where: { id },
    })

    res.json({ message: 'Noticia eliminada correctamente' })
  } catch (error) {
    console.error('Error deleting noticia:', error)
    res.status(500).json({ error: 'Error al eliminar noticia' })
  }
})

export default router
