import express from 'express'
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

// Función para obtener noticias (con fallback a mock)
async function getNoticias(categoria?: string, limit = 20, offset = 0) {
  if (prisma) {
    try {
      const noticias = await prisma.noticia.findMany({
        where: categoria ? { categoria } : undefined,
        take: Number(limit),
        skip: Number(offset),
        orderBy: { createdAt: 'desc' },
        include: {
          autor: {
            select: {
              id: true,
              nombre: true,
            },
          },
        },
      })
      if (noticias.length > 0) {
        return noticias
      }
    } catch (error) {
      console.log('Error con Prisma, usando datos mock:', error)
    }
  }

  // Fallback a datos mock
  let noticias = [...mockNoticias]
  
  if (categoria) {
    noticias = noticias.filter(n => n.categoria === categoria)
  }
  
  // Ordenar por fecha (más recientes primero)
  noticias.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
  
  // Aplicar paginación
  return noticias.slice(Number(offset), Number(offset) + Number(limit))
}

// Obtener todas las noticias
router.get('/', async (req, res) => {
  try {
    const { categoria, limit = 20, offset = 0 } = req.query

    const noticias = await getNoticias(
      categoria as string | undefined,
      Number(limit),
      Number(offset)
    )

    // Formatear para que coincida con el formato esperado
    const formattedNoticias = noticias.map((noticia: any) => ({
      id: noticia.id,
      titulo: noticia.titulo,
      contenido: noticia.contenido,
      resumen: noticia.resumen,
      categoria: noticia.categoria,
      slug: noticia.slug,
      imagenes: noticia.imagenes || [],
      videos: noticia.videos || [],
      referencias: noticia.referencias || noticia.tags || [],
      enlacesRelacionados: noticia.enlacesRelacionados || [],
      publicado: true,
      vistas: noticia.vistas || 0,
      createdAt: noticia.fecha || noticia.createdAt || new Date().toISOString(),
      updatedAt: noticia.fecha || noticia.updatedAt || new Date().toISOString(),
      autor: noticia.autor || {
        id: 'default',
        nombre: noticia.autor || 'BC Noticias',
      },
    }))

    res.json(formattedNoticias)
  } catch (error) {
    console.error('Error fetching noticias:', error)
    res.status(500).json({ error: 'Error al obtener noticias' })
  }
})

// Obtener una noticia por ID o slug
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params

    let noticia = null

    if (prisma) {
      try {
        noticia = await prisma.noticia.findFirst({
          where: {
            OR: [
              { id },
              { slug: id },
            ],
          },
          include: {
            autor: {
              select: {
                id: true,
                nombre: true,
                email: true,
              },
            },
          },
        })
      } catch (error) {
        console.log('Error con Prisma, usando datos mock')
      }
    }

    // Fallback a datos mock
    if (!noticia) {
      noticia = mockNoticias.find(n => n.id === id || n.slug === id)
    }

    if (!noticia) {
      return res.status(404).json({ error: 'Noticia no encontrada' })
    }

    // Formatear respuesta
    const formattedNoticia = {
      id: noticia.id,
      titulo: noticia.titulo,
      contenido: noticia.contenido,
      resumen: noticia.resumen,
      categoria: noticia.categoria,
      slug: noticia.slug,
      imagenes: noticia.imagenes || [],
      videos: noticia.videos || [],
      referencias: noticia.referencias || noticia.tags || [],
      enlacesRelacionados: noticia.enlacesRelacionados || [],
      publicado: true,
      vistas: noticia.vistas || 0,
      createdAt: noticia.fecha || noticia.createdAt || new Date().toISOString(),
      updatedAt: noticia.fecha || noticia.updatedAt || new Date().toISOString(),
      autor: noticia.autor || {
        id: 'default',
        nombre: 'BC Noticias',
        email: 'contacto@bcnoticias.com.co',
      },
    }

    res.json(formattedNoticia)
  } catch (error) {
    console.error('Error fetching noticia:', error)
    res.status(500).json({ error: 'Error al obtener la noticia' })
  }
})

// Obtener noticias por categoría
router.get('/categoria/:categoria', async (req, res) => {
  try {
    const { categoria } = req.params
    const { limit = 20, offset = 0 } = req.query

    const noticias = await getNoticias(categoria, Number(limit), Number(offset))

    // Formatear para que coincida con el formato esperado
    const formattedNoticias = noticias.map((noticia: any) => ({
      id: noticia.id,
      titulo: noticia.titulo,
      contenido: noticia.contenido,
      resumen: noticia.resumen,
      categoria: noticia.categoria,
      slug: noticia.slug,
      imagenes: noticia.imagenes || [],
      videos: noticia.videos || [],
      referencias: noticia.referencias || noticia.tags || [],
      enlacesRelacionados: noticia.enlacesRelacionados || [],
      publicado: true,
      vistas: noticia.vistas || 0,
      createdAt: noticia.fecha || noticia.createdAt || new Date().toISOString(),
      updatedAt: noticia.fecha || noticia.updatedAt || new Date().toISOString(),
    }))

    res.json(formattedNoticias)
  } catch (error) {
    console.error('Error fetching noticias by categoria:', error)
    res.status(500).json({ error: 'Error al obtener noticias por categoría' })
  }
})

export default router
