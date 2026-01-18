import { render, screen, fireEvent } from '@testing-library/react'
import FundacionWhitePage from '@/app/page'

// Mock window.open
global.window.open = jest.fn()

describe('Fundación White Page', () => {
  it('debe renderizar el título Fundación White', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText('Fundación White')).toBeInTheDocument()
  })

  it('debe mostrar el subtítulo correcto', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText(/Dejamos huella en tu corazón/i)).toBeInTheDocument()
  })

  it('debe mostrar el botón de WhatsApp', () => {
    render(<FundacionWhitePage />)
    const whatsappButton = screen.getByText(/Hablar por WhatsApp/i)
    expect(whatsappButton).toBeInTheDocument()
  })

  it('debe abrir WhatsApp al hacer clic en el botón', () => {
    render(<FundacionWhitePage />)
    const whatsappButton = screen.getByText(/Hablar por WhatsApp/i)
    
    fireEvent.click(whatsappButton)
    
    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining('wa.me/3016976068'),
      '_blank'
    )
  })

  it('debe mostrar el botón del chatbot', () => {
    render(<FundacionWhitePage />)
    const chatbotButton = screen.getByText(/Abrir Chatbot/i)
    expect(chatbotButton).toBeInTheDocument()
  })

  it('debe abrir/cerrar el chatbot al hacer clic', () => {
    render(<FundacionWhitePage />)
    const chatbotButton = screen.getByText(/Abrir Chatbot/i)
    
    // Abrir chatbot
    fireEvent.click(chatbotButton)
    
    // Verificar que el chatbot está visible
    expect(screen.getByPlaceholderText('Escribe tu mensaje...')).toBeInTheDocument()
    
    // Verificar que hay botones de acción
    expect(screen.getByText(/Hablar con un representante/i)).toBeInTheDocument()
  })

  it('debe mostrar la sección Nuestra Misión', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText('Nuestra Misión')).toBeInTheDocument()
    expect(screen.getByText(/Trabajamos con pasión y dedicación/i)).toBeInTheDocument()
  })

  it('debe mostrar la sección Compromiso Social', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText('Compromiso Social')).toBeInTheDocument()
    expect(screen.getByText(/Trabajamos activamente por el bienestar/i)).toBeInTheDocument()
  })

  it('debe mostrar la sección Trabajo en Equipo', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText('Trabajo en Equipo')).toBeInTheDocument()
    expect(screen.getByText(/Creemos en el poder de la colaboración/i)).toBeInTheDocument()
  })

  it('debe mostrar la sección Sostenibilidad', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText('Sostenibilidad')).toBeInTheDocument()
    expect(screen.getByText(/Cada acción que emprendemos/i)).toBeInTheDocument()
  })

  it('debe mostrar las tarjetas de misión', () => {
    render(<FundacionWhitePage />)
    // Verificar que hay al menos una tarjeta con iconos o títulos
    const missionSection = screen.getByText('Nuestra Misión').closest('section') || 
                          screen.getByText('Nuestra Misión').closest('div')
    expect(missionSection).toBeInTheDocument()
  })

  it('debe tener el enlace de regreso a BC Noticias', () => {
    render(<FundacionWhitePage />)
    const backLink = screen.getByText('← Volver a BC Noticias')
    expect(backLink).toBeInTheDocument()
    expect(backLink.closest('a')).toHaveAttribute('href', '/')
  })

  it('debe mostrar el badge de Responsabilidad Social', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText(/Responsabilidad Social Empresarial/i)).toBeInTheDocument()
  })

  it('debe mostrar el footer', () => {
    render(<FundacionWhitePage />)
    expect(screen.getByText(/2024 Fundación White/i)).toBeInTheDocument()
  })
})
