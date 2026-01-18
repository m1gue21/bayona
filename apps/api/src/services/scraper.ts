import axios from 'axios'
import * as cheerio from 'cheerio'
import { PrismaClient } from '@prisma/client'

// Intentar inicializar Prisma, pero usar fallback si falla
let prisma: PrismaClient | null = null
try {
  prisma = new PrismaClient()
} catch (error) {
  console.log('Prisma no disponible en scraper, el scraper estará limitado')
}

const BASE_URL = 'https://www.bcnoticias.com.co'

interface ScrapedArticle {
  titulo: string
  contenido: string
  resumen?: string
  categoria: string
  imagenes: string[]
  videos: string[]
  fecha?: string
  autor?: string
  tags: string[]
  url: string
  slug: string
}

// Mapeo de categorías del sitio a nuestras categorías
const categoriaMap: Record<string, string> = {
  'deportes': 'deportes',
  'deporte': 'deportes',
  'deportiva': 'deportes',
  'arena deportiva': 'deportes',
  'comida': 'comida',
  'gastronomía': 'comida',
  'entre platos': 'comida',
  'eventos': 'eventos',
  'el plan manizales': 'eventos',
  'política': 'politica',
  'la corul': 'politica',
  'turismo': 'turismo',
  'pasaporte viajero': 'turismo',
  'empresa': 'empresa',
  'haciendo empresa': 'empresa',
  'voz ciudadana': 'voz-ciudadana',
  'palabra de vecino': 'voz-ciudadana',
  'personajes': 'personajes',
  'desde el andén': 'personajes',
  'educación': 'educacion',
  'al aula': 'educacion',
  'música': 'musica',
  'playlist': 'musica',
  'foro': 'foro',
  'qué piensas': 'foro',
  'ojo ciudadano': 'batman',
  'batman': 'batman',
  'movilidad': 'movilidad',
  'fundación white': 'fundacion-white',
}

export function normalizeCategoria(categoria: string): string {
  const lower = categoria.toLowerCase().trim()
  return categoriaMap[lower] || 'politica' // default
}

export function generateSlug(titulo: string): string {
  return titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function scrapeArticle(url: string): Promise<ScrapedArticle | null> {
  try {
    console.log(`Scraping: ${url}`)
    
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      timeout: 10000,
    })

    const $ = cheerio.load(response.data)

    // Extraer título
    const titulo =
      $('h1.entry-title, h1.post-title, article h1, .post-header h1').first().text().trim() ||
      $('h1').first().text().trim() ||
      'Sin título'

    if (!titulo || titulo === 'Sin título') {
      console.log(`No se pudo extraer título de ${url}`)
      return null
    }

    // Extraer contenido
    const contenido =
      $('.entry-content, .post-content, article .content, .article-content')
        .first()
        .html() ||
      $('article').first().html() ||
      $('.content').first().html() ||
      ''

    // Extraer resumen (primeros párrafos)
    const resumen =
      $('.entry-summary, .post-excerpt, .excerpt').first().text().trim() ||
      $('p').first().text().trim().substring(0, 300) ||
      ''

    // Extraer imágenes
    const imagenes: string[] = []
    $('img').each((_, el) => {
      const src = $(el).attr('src') || $(el).attr('data-src')
      if (src && !src.includes('logo') && !src.includes('icon')) {
        const fullUrl = src.startsWith('http') ? src : `${BASE_URL}${src}`
        imagenes.push(fullUrl)
      }
    })

    // Extraer videos
    const videos: string[] = []
    $('iframe[src*="youtube"], iframe[src*="vimeo"], video source').each((_, el) => {
      const src = $(el).attr('src')
      if (src) {
        videos.push(src)
      }
    })

    // Extraer categorías/tags
    const tags: string[] = []
    $('.tags a, .categories a, .post-tags a, .tag').each((_, el) => {
      const tag = $(el).text().trim()
      if (tag) tags.push(tag)
    })

    // Determinar categoría principal
    let categoria = 'politica' // default
    if (tags.length > 0) {
      categoria = normalizeCategoria(tags[0])
    } else {
      // Intentar extraer de la URL o breadcrumbs
      const breadcrumb = $('.breadcrumb, .breadcrumbs').text().toLowerCase()
      for (const [key, value] of Object.entries(categoriaMap)) {
        if (breadcrumb.includes(key) || url.toLowerCase().includes(key)) {
          categoria = value
          break
        }
      }
    }

    // Extraer fecha
    const fecha =
      $('time, .post-date, .entry-date, .date').first().attr('datetime') ||
      $('time, .post-date, .entry-date, .date').first().text().trim() ||
      new Date().toISOString()

    // Extraer autor
    const autor =
      $('.author, .post-author, .by-author, .entry-author').first().text().trim() ||
      'BC Noticias'

    const slug = generateSlug(titulo)

    return {
      titulo,
      contenido: contenido.replace(/\s+/g, ' ').trim(),
      resumen: resumen.substring(0, 500),
      categoria,
      imagenes: [...new Set(imagenes)], // Eliminar duplicados
      videos: [...new Set(videos)],
      fecha,
      autor,
      tags: [...new Set(tags)],
      url,
      slug,
    }
  } catch (error: any) {
    console.error(`Error scraping ${url}:`, error.message)
    return null
  }
}

export async function scrapeHomePage(): Promise<string[]> {
  try {
    console.log(`Scraping homepage: ${BASE_URL}`)
    
    const response = await axios.get(BASE_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      timeout: 10000,
    })

    const $ = cheerio.load(response.data)
    const articleLinks: Set<string> = new Set()

    // Buscar enlaces de artículos
    $('a').each((_, el) => {
      const href = $(el).attr('href')
      if (href) {
        let fullUrl = ''
        if (href.startsWith('http')) {
          fullUrl = href
        } else if (href.startsWith('/')) {
          fullUrl = `${BASE_URL}${href}`
        }

        // Filtrar solo URLs de artículos
        if (
          fullUrl &&
          fullUrl.includes('bcnoticias.com.co') &&
          !fullUrl.includes('#') &&
          !fullUrl.includes('tag/') &&
          !fullUrl.includes('category/') &&
          !fullUrl.includes('author/') &&
          !fullUrl.includes('page/') &&
          !fullUrl.includes('wp-admin') &&
          !fullUrl.includes('wp-content')
        ) {
          articleLinks.add(fullUrl)
        }
      }
    })

    return Array.from(articleLinks)
  } catch (error: any) {
    console.error(`Error scraping homepage:`, error.message)
    return []
  }
}

export async function scrapeAndSave(limit: number = 50): Promise<{ success: number; errors: number }> {
  let success = 0
  let errors = 0

  // Si Prisma no está disponible, devolver información
  if (!prisma) {
    console.log('⚠️  Prisma no está disponible. El scraper solo puede obtener datos, no guardarlos.')
    console.log('⚠️  Para usar el scraper completamente, configura PostgreSQL y ejecuta: pnpm prisma generate')
    return { success: 0, errors: 0 }
  }

  try {
    // Obtener o crear usuario por defecto
    let defaultUser
    try {
      defaultUser = await prisma.usuario.findFirst({
        where: { email: 'scraper@bcnoticias.com.co' },
      })

      if (!defaultUser) {
        defaultUser = await prisma.usuario.create({
          data: {
            nombre: 'Scraper BC Noticias',
            email: 'scraper@bcnoticias.com.co',
            rol: 'editor',
          },
        })
      }
    } catch (dbError: any) {
      console.error('Error con base de datos:', dbError.message)
      return { success: 0, errors: 1 }
    }

    // Obtener enlaces de artículos
    const articleLinks = await scrapeHomePage()
    console.log(`Found ${articleLinks.length} article links`)

    // Limitar cantidad
    const linksToProcess = articleLinks.slice(0, limit)

    for (const link of linksToProcess) {
      await delay(1000) // Esperar 1 segundo entre requests

      const article = await scrapeArticle(link)

      if (article) {
        try {
          // Verificar si ya existe
          const existing = await prisma.noticia.findUnique({
            where: { slug: article.slug },
          })

          if (!existing) {
            await prisma.noticia.create({
              data: {
                titulo: article.titulo,
                contenido: article.contenido,
                resumen: article.resumen,
                categoria: article.categoria,
                autorId: defaultUser.id,
                imagenes: article.imagenes,
                videos: article.videos,
                referencias: article.tags,
                enlacesRelacionados: [],
                slug: article.slug,
                publicado: true,
              },
            })
            success++
            console.log(`✓ Saved: ${article.titulo.substring(0, 50)}...`)
          } else {
            console.log(`⊘ Already exists: ${article.titulo.substring(0, 50)}...`)
          }
        } catch (dbError: any) {
          console.error(`Error saving article:`, dbError.message)
          errors++
        }
      } else {
        errors++
      }
    }

    return { success, errors }
  } catch (error: any) {
    console.error('Error in scrapeAndSave:', error.message)
    return { success, errors }
  }
}
