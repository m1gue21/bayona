import { scrapeArticle, normalizeCategoria, generateSlug } from '../../services/scraper'
import axios from 'axios'
import * as cheerio from 'cheerio'

// Mock axios
jest.mock('axios')
const mockedAxios = axios as jest.Mocked<typeof axios>

// Mock cheerio
jest.mock('cheerio')

describe('Scraper Service', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('normalizeCategoria', () => {
    it('should normalize "deportes" to "deportes"', () => {
      const result = normalizeCategoria('deportes')
      expect(result).toBe('deportes')
    })

    it('should normalize "Arena Deportiva" to "deportes"', () => {
      const result = normalizeCategoria('Arena Deportiva')
      expect(result).toBe('deportes')
    })

    it('should normalize "La Corul" to "politica"', () => {
      const result = normalizeCategoria('La Corul')
      expect(result).toBe('politica')
    })

    it('should return default "politica" for unknown category', () => {
      const result = normalizeCategoria('categoria desconocida')
      expect(result).toBe('politica')
    })
  })

  describe('generateSlug', () => {
    it('should generate slug from title', () => {
      const slug = generateSlug('Test Article Title')
      expect(slug).toBe('test-article-title')
    })

    it('should handle special characters', () => {
      const slug = generateSlug('Artículo con ñ y acentos áéíóú')
      expect(slug).toBe('articulo-con-n-y-acentos-aeiou')
    })

    it('should handle empty string', () => {
      const slug = generateSlug('')
      expect(slug).toBe('')
    })
  })

  describe('scrapeArticle', () => {
    const mockHtml = `
      <html>
        <head><title>Test Article</title></head>
        <body>
          <h1 class="entry-title">Test Article Title</h1>
          <div class="entry-content">
            <p>This is the article content.</p>
            <img src="/image.jpg" alt="Test Image" />
          </div>
          <div class="tags">
            <a href="/tag/deportes">Deportes</a>
          </div>
          <time datetime="2024-01-01">2024-01-01</time>
        </body>
      </html>
    `

    it('should scrape article successfully', async () => {
      mockedAxios.get.mockResolvedValueOnce({
        data: mockHtml,
      })

      const mockLoad = jest.fn().mockReturnValue({
        html: () => mockHtml,
        text: () => 'Test Article Title',
        find: jest.fn(),
      })

      ;(cheerio.load as jest.Mock) = jest.fn().mockReturnValue(mockLoad())

      const result = await scrapeArticle('https://www.bcnoticias.com.co/test-article')

      expect(mockedAxios.get).toHaveBeenCalledWith(
        'https://www.bcnoticias.com.co/test-article',
        expect.objectContaining({
          headers: expect.objectContaining({
            'User-Agent': expect.any(String),
          }),
          timeout: 10000,
        })
      )
    })

    it('should return null on error', async () => {
      mockedAxios.get.mockRejectedValueOnce(new Error('Network error'))

      const result = await scrapeArticle('https://www.bcnoticias.com.co/test-article')

      expect(result).toBeNull()
    })
  })
})
