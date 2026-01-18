import { render, screen, waitFor } from '@testing-library/react'
import axios from 'axios'
import NoticiasPage from '@/app/noticias/page'

// Mock axios
jest.mock('axios')
const mockedAxios = axios as jest.Mocked<typeof axios>

describe('Noticias Page', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render loading state initially', () => {
    mockedAxios.get.mockImplementation(() => new Promise(() => {})) // Never resolves

    render(<NoticiasPage />)
    expect(screen.getByText(/Cargando noticias/i)).toBeInTheDocument()
  })

  it('should render noticias when loaded', async () => {
    const mockNoticias = [
      {
        id: '1',
        titulo: 'Test Noticia 1',
        contenido: 'Contenido 1',
        categoria: 'deportes',
        slug: 'test-noticia-1',
        resumen: 'Resumen 1',
        imagenes: [],
        videos: [],
        referencias: [],
        enlacesRelacionados: [],
        publicado: true,
        vistas: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]

    mockedAxios.get.mockResolvedValueOnce({ data: mockNoticias })

    render(<NoticiasPage />)

    await waitFor(() => {
      expect(screen.getByText('Test Noticia 1')).toBeInTheDocument()
    })
  })

  it('should render empty state when no noticias', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: [] })

    render(<NoticiasPage />)

    await waitFor(() => {
      expect(screen.getByText(/No hay noticias disponibles/i)).toBeInTheDocument()
    })
  })

  it('should handle errors gracefully', async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('Network error'))

    render(<NoticiasPage />)

    await waitFor(() => {
      expect(screen.getByText(/No hay noticias disponibles/i)).toBeInTheDocument()
    })
  })
})
