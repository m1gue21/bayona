// Tipos compartidos para todo el monorepo

export interface Noticia {
  id: string
  titulo: string
  contenido: string
  resumen?: string
  categoria: Categoria
  autorId: string
  autor?: {
    id: string
    nombre: string
    email?: string
  }
  imagenes: string[]
  videos: string[]
  referencias: string[]
  enlacesRelacionados: string[]
  slug: string
  publicado: boolean
  vistas: number
  createdAt: string
  updatedAt: string
}

export type Categoria =
  | 'movilidad'
  | 'deportes'
  | 'comida'
  | 'eventos'
  | 'politica'
  | 'turismo'
  | 'empresa'
  | 'voz-ciudadana'
  | 'personajes'
  | 'educacion'
  | 'musica'
  | 'foro'
  | 'batman'
  | 'fundacion-white'

export interface Usuario {
  id: string
  nombre: string
  email: string
  rol: 'lector' | 'editor' | 'admin'
  createdAt: string
  updatedAt: string
}

export interface ChatMessage {
  id?: string
  pregunta: string
  respuesta: string
  userId?: string
  contexto?: any
  timestamp?: string
}

export interface RadioStatus {
  status: 'live' | 'offline'
  title: string
  subtitle: string
  listeners: number
  streamUrl: string
}

export interface RadioPlaylist {
  currentTrack: string
  nextTracks: string[]
  history: string[]
}

export const CATEGORIAS: Record<Categoria, { nombre: string; slug: Categoria; icon: string }> = {
  movilidad: { nombre: 'Movilidad BC', slug: 'movilidad', icon: '🚗' },
  deportes: { nombre: 'Arena Deportiva', slug: 'deportes', icon: '⚽' },
  comida: { nombre: 'Entre Platos', slug: 'comida', icon: '🍽️' },
  eventos: { nombre: 'El Plan Manizales', slug: 'eventos', icon: '🎉' },
  politica: { nombre: 'La Corul', slug: 'politica', icon: '🏛️' },
  turismo: { nombre: 'Pasaporte Viajero', slug: 'turismo', icon: '✈️' },
  empresa: { nombre: 'Haciendo Empresa', slug: 'empresa', icon: '💼' },
  'voz-ciudadana': { nombre: 'Palabra de Vecino', slug: 'voz-ciudadana', icon: '🗣️' },
  personajes: { nombre: 'Desde el Andén', slug: 'personajes', icon: '👥' },
  educacion: { nombre: 'Al Aula', slug: 'educacion', icon: '📚' },
  musica: { nombre: 'Playlist', slug: 'musica', icon: '🎵' },
  foro: { nombre: '¿Qué Piensas?', slug: 'foro', icon: '💭' },
  batman: { nombre: 'Ojo Ciudadano', slug: 'batman', icon: '👁️' },
  'fundacion-white': { nombre: 'Fundación White', slug: 'fundacion-white', icon: '💚' },
}
