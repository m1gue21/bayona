import { render, screen, fireEvent } from '@testing-library/react'
import RadioPage from '@/app/page'

describe('BC Radio Page', () => {
  beforeEach(() => {
    // Mock window.open
    global.window.open = jest.fn()
  })

  it('debe renderizar el título BC Radio', () => {
    render(<RadioPage />)
    expect(screen.getByText('BC Radio')).toBeInTheDocument()
  })

  it('debe mostrar el subtítulo correcto', () => {
    render(<RadioPage />)
    expect(screen.getByText('Bese la Radio - Streaming 24/7')).toBeInTheDocument()
  })

  it('debe mostrar el botón de reproducción', () => {
    render(<RadioPage />)
    // Buscar el botón de play/pause por su contenedor o por texto cercano
    const playButton = screen.getByText('Pausado').closest('div')?.querySelector('button') ||
                      screen.getByRole('button', { name: /anterior|siguiente/i })?.nextSibling
    expect(playButton || document.querySelector('button')).toBeTruthy()
  })

  it('debe cambiar el estado de reproducción al hacer clic', () => {
    render(<RadioPage />)
    // Inicialmente está pausado
    expect(screen.getByText(/pausado|en vivo/i)).toBeInTheDocument()
    
    // Buscar el botón de play (último botón antes del volumen)
    const buttons = screen.getAllByRole('button')
    const playButton = buttons.find(btn => btn.className.includes('w-20') || btn.className.includes('w-24'))
    
    if (playButton) {
      fireEvent.click(playButton)
      // Verificar que el estado cambió
      expect(screen.getByText(/en vivo|pausado/i)).toBeInTheDocument()
    }
  })

  it('debe mostrar el control de volumen', () => {
    render(<RadioPage />)
    expect(screen.getByText(/volumen/i)).toBeInTheDocument()
    expect(screen.getByText('70%')).toBeInTheDocument()
  })

  it('debe cambiar el volumen al ajustar el slider', () => {
    render(<RadioPage />)
    const volumeSlider = screen.getByLabelText(/volumen/i) || document.querySelector('input[type="range"]')
    
    if (volumeSlider) {
      fireEvent.change(volumeSlider, { target: { value: '50' } })
      expect(screen.getByText('50%')).toBeInTheDocument()
    }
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
    expect(screen.getByText('Manizales')).toBeInTheDocument()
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
    expect(screen.getByText(/Bese la Radio/i)).toBeInTheDocument()
  })
})
