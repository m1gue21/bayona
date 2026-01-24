import { render, screen, fireEvent } from '@testing-library/react'
import RadioPage from '@/app/page'

const mockPlay = jest.fn()
const mockStop = jest.fn()
const mockSetVolume = jest.fn()

jest.mock('@/hooks/useRadioPlayer', () => ({
  useRadioPlayer: () => ({
    isPlaying: false,
    volume: 70,
    metadata: {
      title: 'Test Song',
      artist: 'Test Artist',
      album: 'Test Album',
      cover: '',
      is_live: false,
      updated_at: '2024-01-01T00:00:00Z',
    },
    stats: {
      listeners: 42,
      peak_listeners: 100,
      uptime_seconds: 3600,
      stream_status: 'online',
      bitrate: 128,
      format: 'audio/mpeg',
    },
    status: {
      mode: 'autodj',
      queue_length: 3,
    },
    isLoading: false,
    error: null,
    play: mockPlay,
    stop: mockStop,
    setVolume: mockSetVolume,
  }),
}))

describe('BC Radio Page', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('debe renderizar el título BC Radio', () => {
    render(<RadioPage />)
    expect(screen.getByText('BC Radio')).toBeInTheDocument()
  })

  it('debe mostrar el subtítulo correcto', () => {
    render(<RadioPage />)
    expect(screen.getByText('Bese la Radio - Streaming 24/7')).toBeInTheDocument()
  })

  it('debe mostrar la información de la canción actual', () => {
    render(<RadioPage />)
    expect(screen.getByText('Test Artist - Test Song')).toBeInTheDocument()
  })

  it('debe mostrar las estadísticas de oyentes', () => {
    render(<RadioPage />)
    expect(screen.getByText('42')).toBeInTheDocument()
    expect(screen.getByText('Oyentes')).toBeInTheDocument()
  })

  it('debe mostrar el control de volumen', () => {
    render(<RadioPage />)
    expect(screen.getByText(/volumen/i)).toBeInTheDocument()
    expect(screen.getByText('70%')).toBeInTheDocument()
  })

  it('debe mostrar la programación', () => {
    render(<RadioPage />)
    expect(screen.getByText('Programación')).toBeInTheDocument()
    expect(screen.getByText('Buenos Días Manizales')).toBeInTheDocument()
    expect(screen.getByText('Mediodía Informativo')).toBeInTheDocument()
  })

  it('debe mostrar las tarjetas de información', () => {
    render(<RadioPage />)
    expect(screen.getByText('24/7')).toBeInTheDocument()
    expect(screen.getByText('Gratis')).toBeInTheDocument()
  })

  it('debe tener el enlace de regreso a BC Noticias', () => {
    render(<RadioPage />)
    const backLink = screen.getByText('← Volver a BC Noticias')
    expect(backLink).toBeInTheDocument()
    expect(backLink.closest('a')).toHaveAttribute('href', '/')
  })

  it('debe mostrar la ubicación correcta', () => {
    render(<RadioPage />)
    expect(screen.getByText('Manizales, Caldas - Colombia')).toBeInTheDocument()
  })

  it('debe mostrar el footer', () => {
    render(<RadioPage />)
    expect(screen.getByText(/2024 BC Radio/i)).toBeInTheDocument()
  })
})
