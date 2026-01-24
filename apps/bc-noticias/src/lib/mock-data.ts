export interface Autor {
  id: string
  nombre: string
  avatar: string
  rol: string
}

export interface Noticia {
  id: string
  titulo: string
  slug: string
  resumen: string
  contenido: string
  imagen: string
  categoria: string
  categoriaSlug: string
  autor: Autor
  fecha: string
  vistas: number
  tiempoLectura: number
  destacada: boolean
  tags: string[]
}

export interface Categoria {
  nombre: string
  slug: string
  descripcion: string
  icono: string
  color: string
}

export const autores: Autor[] = [
  { id: '1', nombre: 'Carlos Restrepo', avatar: 'https://i.pravatar.cc/150?img=11', rol: 'Editor Deportivo' },
  { id: '2', nombre: 'María González', avatar: 'https://i.pravatar.cc/150?img=5', rol: 'Periodista Cultural' },
  { id: '3', nombre: 'Andrés Mejía', avatar: 'https://i.pravatar.cc/150?img=12', rol: 'Corresponsal Político' },
  { id: '4', nombre: 'Laura Díaz', avatar: 'https://i.pravatar.cc/150?img=9', rol: 'Editora de Tecnología' },
  { id: '5', nombre: 'Felipe Castro', avatar: 'https://i.pravatar.cc/150?img=8', rol: 'Periodista Ciudadano' },
  { id: '6', nombre: 'Camila Torres', avatar: 'https://i.pravatar.cc/150?img=32', rol: 'Editora General' },
  { id: '7', nombre: 'Juan Pablo Ríos', avatar: 'https://i.pravatar.cc/150?img=15', rol: 'Corresponsal Regional' },
  { id: '8', nombre: 'Valentina Marín', avatar: 'https://i.pravatar.cc/150?img=25', rol: 'Periodista de Entretenimiento' },
]

export const categorias: Categoria[] = [
  { nombre: 'Arena Deportiva', slug: 'deportes', descripcion: 'Toda la actualidad deportiva de Manizales y el mundo', icono: '⚽', color: 'from-green-500 to-emerald-600' },
  { nombre: 'Entre Platos', slug: 'comida', descripcion: 'Gastronomía, restaurantes y recetas locales', icono: '🍽️', color: 'from-orange-500 to-red-500' },
  { nombre: 'El Plan Manizales', slug: 'eventos', descripcion: 'Eventos, conciertos y actividades en la ciudad', icono: '🎉', color: 'from-purple-500 to-pink-500' },
  { nombre: 'La Corul', slug: 'politica', descripcion: 'Noticias políticas y de gobierno local', icono: '🏛️', color: 'from-blue-600 to-indigo-700' },
  { nombre: 'Pasaporte Viajero', slug: 'turismo', descripcion: 'Destinos, viajes y turismo en el eje cafetero', icono: '✈️', color: 'from-cyan-500 to-blue-500' },
  { nombre: 'Haciendo Empresa', slug: 'empresa', descripcion: 'Emprendimiento, negocios y economía local', icono: '💼', color: 'from-amber-500 to-yellow-500' },
  { nombre: 'Palabra de Vecino', slug: 'voz-ciudadana', descripcion: 'La voz de los ciudadanos de Manizales', icono: '🗣️', color: 'from-teal-500 to-green-500' },
  { nombre: 'Desde el Andén', slug: 'personajes', descripcion: 'Historias y perfiles de personajes locales', icono: '👥', color: 'from-rose-500 to-pink-600' },
  { nombre: 'Al Aula', slug: 'educacion', descripcion: 'Educación, universidades y formación', icono: '📚', color: 'from-indigo-500 to-purple-600' },
  { nombre: 'Playlist', slug: 'musica', descripcion: 'Música, artistas y eventos musicales', icono: '🎵', color: 'from-fuchsia-500 to-purple-500' },
  { nombre: '¿Qué Piensas?', slug: 'foro', descripcion: 'Opinión y debate ciudadano', icono: '💭', color: 'from-slate-500 to-gray-600' },
  { nombre: 'Ojo Ciudadano', slug: 'batman', descripcion: 'Denuncias y vigilancia ciudadana', icono: '👁️', color: 'from-gray-700 to-slate-800' },
]

export const noticias: Noticia[] = [
  {
    id: '1',
    titulo: 'Once Caldas se prepara para el clásico ante Deportivo Pereira',
    slug: 'once-caldas-clasico-pereira',
    resumen: 'El equipo blanco intensifica sus entrenamientos de cara al derbi cafetero que se disputará este fin de semana en el Palogrande.',
    contenido: `El técnico del Once Caldas confirmó la convocatoria de 23 jugadores para el esperado clásico contra Deportivo Pereira.`,
    imagen: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=500&fit=crop',
    categoria: 'Arena Deportiva',
    categoriaSlug: 'deportes',
    autor: autores[0],
    fecha: '2025-01-24',
    vistas: 2847,
    tiempoLectura: 4,
    destacada: true,
    tags: ['Once Caldas', 'Deportivo Pereira', 'Liga BetPlay']
  },
  {
    id: '2',
    titulo: 'Nuevo restaurante de comida fusión abre sus puertas en el Cable',
    slug: 'restaurante-fusion-cable',
    resumen: 'La propuesta gastronómica combina sabores tradicionales caldenses con técnicas de cocina asiática.',
    contenido: `Un nuevo concepto gastronómico llega al sector del Cable en Manizales.`,
    imagen: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop',
    categoria: 'Entre Platos',
    categoriaSlug: 'comida',
    autor: autores[1],
    fecha: '2025-01-23',
    vistas: 1523,
    tiempoLectura: 3,
    destacada: true,
    tags: ['Gastronomía', 'Restaurantes', 'Cable']
  },
  {
    id: '3',
    titulo: 'Feria de Manizales 2025: Programación completa de conciertos',
    slug: 'feria-manizales-2025-conciertos',
    resumen: 'La administración municipal reveló los artistas que se presentarán en la próxima edición de la feria más importante de la región.',
    contenido: `La Alcaldía de Manizales dio a conocer la programación oficial de conciertos para la Feria de Manizales 2025.`,
    imagen: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=500&fit=crop',
    categoria: 'El Plan Manizales',
    categoriaSlug: 'eventos',
    autor: autores[1],
    fecha: '2025-01-22',
    vistas: 5621,
    tiempoLectura: 5,
    destacada: true,
    tags: ['Feria de Manizales', 'Conciertos', 'Eventos']
  },
  {
    id: '4',
    titulo: 'Alcaldía presenta plan de inversión para infraestructura vial',
    slug: 'alcaldia-plan-infraestructura-vial',
    resumen: 'Más de $50.000 millones serán destinados a la recuperación de vías principales y secundarias de la ciudad.',
    contenido: `El alcalde de Manizales presentó ante el Concejo Municipal el ambicioso plan de inversión.`,
    imagen: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=500&fit=crop',
    categoria: 'La Corul',
    categoriaSlug: 'politica',
    autor: autores[2],
    fecha: '2025-01-21',
    vistas: 3892,
    tiempoLectura: 6,
    destacada: true,
    tags: ['Alcaldía', 'Infraestructura', 'Vías']
  },
  {
    id: '5',
    titulo: 'Termales de Santa Rosa: El destino favorito de los manizaleños',
    slug: 'termales-santa-rosa-destino',
    resumen: 'El complejo termal reporta récord de visitantes durante la temporada de fin de año.',
    contenido: `Los Termales de Santa Rosa de Cabal continúan siendo el destino turístico preferido.`,
    imagen: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=500&fit=crop',
    categoria: 'Pasaporte Viajero',
    categoriaSlug: 'turismo',
    autor: autores[1],
    fecha: '2025-01-20',
    vistas: 2156,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Turismo', 'Termales', 'Santa Rosa']
  },
  {
    id: '6',
    titulo: 'Startup manizaleña recibe inversión de $2 millones de dólares',
    slug: 'startup-manizalena-inversion',
    resumen: 'La empresa de tecnología agrícola logró cerrar su ronda de financiación Serie A con inversionistas internacionales.',
    contenido: `Una prometedora startup de Manizales especializada en tecnología para el sector agrícola anunció el cierre exitoso.`,
    imagen: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=500&fit=crop',
    categoria: 'Haciendo Empresa',
    categoriaSlug: 'empresa',
    autor: autores[3],
    fecha: '2025-01-19',
    vistas: 1876,
    tiempoLectura: 5,
    destacada: true,
    tags: ['Startups', 'Tecnología', 'Inversión']
  },
  {
    id: '7',
    titulo: 'Vecinos de Chipre denuncian falta de alumbrado público',
    slug: 'vecinos-chipre-alumbrado',
    resumen: 'La comunidad solicita a las autoridades la reparación urgente de más de 20 luminarias dañadas.',
    contenido: `Habitantes del tradicional barrio Chipre en Manizales alzaron su voz.`,
    imagen: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=800&h=500&fit=crop',
    categoria: 'Palabra de Vecino',
    categoriaSlug: 'voz-ciudadana',
    autor: autores[4],
    fecha: '2025-01-18',
    vistas: 987,
    tiempoLectura: 3,
    destacada: false,
    tags: ['Chipre', 'Alumbrado', 'Seguridad']
  },
  {
    id: '8',
    titulo: 'Don Alfonso: 50 años vendiendo empanadas en la Plaza de Bolívar',
    slug: 'don-alfonso-empanadas-plaza',
    resumen: 'Conoce la historia del emblemático vendedor que se ha convertido en parte del patrimonio gastronómico de la ciudad.',
    contenido: `Durante cinco décadas, Don Alfonso ha madrugado cada día para preparar las mejores empanadas.`,
    imagen: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800&h=500&fit=crop',
    categoria: 'Desde el Andén',
    categoriaSlug: 'personajes',
    autor: autores[4],
    fecha: '2025-01-17',
    vistas: 2341,
    tiempoLectura: 6,
    destacada: false,
    tags: ['Personajes', 'Gastronomía', 'Historia']
  },
  {
    id: '9',
    titulo: 'Universidad de Caldas inaugura nuevo laboratorio de biotecnología',
    slug: 'unicaldas-laboratorio-biotecnologia',
    resumen: 'La inversión de $3.000 millones permitirá fortalecer la investigación en ciencias agrícolas y medicina.',
    contenido: `La Universidad de Caldas inauguró oficialmente su nuevo laboratorio de biotecnología.`,
    imagen: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=500&fit=crop',
    categoria: 'Al Aula',
    categoriaSlug: 'educacion',
    autor: autores[3],
    fecha: '2025-01-16',
    vistas: 1654,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Universidad de Caldas', 'Biotecnología', 'Investigación']
  },
  {
    id: '10',
    titulo: 'Festival de música andina reunirá a más de 30 agrupaciones',
    slug: 'festival-musica-andina',
    resumen: 'El evento, que se realizará en el Teatro Los Fundadores, busca preservar las tradiciones musicales de la región.',
    contenido: `El próximo mes de febrero, Manizales será sede del Festival de Música Andina Colombiana.`,
    imagen: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=500&fit=crop',
    categoria: 'Playlist',
    categoriaSlug: 'musica',
    autor: autores[1],
    fecha: '2025-01-15',
    vistas: 1432,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Música Andina', 'Festival', 'Cultura']
  },
  {
    id: '11',
    titulo: 'Debate: ¿Debe Manizales tener metro o tranvía?',
    slug: 'debate-metro-tranvia-manizales',
    resumen: 'Expertos en movilidad y ciudadanos discuten sobre el futuro del transporte masivo en la ciudad.',
    contenido: `La discusión sobre el sistema de transporte masivo ideal para Manizales ha tomado fuerza.`,
    imagen: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=500&fit=crop',
    categoria: '¿Qué Piensas?',
    categoriaSlug: 'foro',
    autor: autores[2],
    fecha: '2025-01-14',
    vistas: 3210,
    tiempoLectura: 7,
    destacada: false,
    tags: ['Movilidad', 'Transporte', 'Debate']
  },
  {
    id: '12',
    titulo: 'Ciudadanos reportan hundimiento en la vía al Nevado',
    slug: 'hundimiento-via-nevado',
    resumen: 'Las autoridades cerraron temporalmente un tramo de la carretera mientras evalúan los daños.',
    contenido: `Un hundimiento de aproximadamente 3 metros de diámetro fue reportado en la vía que conduce al Nevado.`,
    imagen: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&h=500&fit=crop',
    categoria: 'Ojo Ciudadano',
    categoriaSlug: 'batman',
    autor: autores[4],
    fecha: '2025-01-13',
    vistas: 4521,
    tiempoLectura: 3,
    destacada: false,
    tags: ['Vías', 'Emergencia', 'Nevado']
  },
  {
    id: '13',
    titulo: 'Jugador del Once Caldas es convocado a la Selección Colombia',
    slug: 'jugador-once-caldas-seleccion',
    resumen: 'El mediocampista de 22 años recibió su primera convocatoria para los partidos de eliminatorias.',
    contenido: `Gran noticia para el fútbol caldense: el talentoso mediocampista del Once Caldas fue convocado por el técnico de la Selección Colombia.`,
    imagen: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=500&fit=crop',
    categoria: 'Arena Deportiva',
    categoriaSlug: 'deportes',
    autor: autores[0],
    fecha: '2025-01-24',
    vistas: 4523,
    tiempoLectura: 3,
    destacada: true,
    tags: ['Once Caldas', 'Selección Colombia', 'Eliminatorias']
  },
  {
    id: '14',
    titulo: 'Ciclista manizaleño gana etapa en la Vuelta al Táchira',
    slug: 'ciclista-manizaleno-vuelta-tachira',
    resumen: 'El joven pedalista de 24 años se impuso en la etapa reina de la competencia venezolana.',
    contenido: `Un ciclista nacido en Manizales conquistó la etapa más difícil de la Vuelta al Táchira en Venezuela.`,
    imagen: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800&h=500&fit=crop',
    categoria: 'Arena Deportiva',
    categoriaSlug: 'deportes',
    autor: autores[0],
    fecha: '2025-01-23',
    vistas: 2134,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Ciclismo', 'Vuelta al Táchira', 'Deportes']
  },
  {
    id: '15',
    titulo: 'Liga de baloncesto caldense inicia este fin de semana',
    slug: 'liga-baloncesto-caldense',
    resumen: '12 equipos disputarán el torneo departamental que clasificará al nacional.',
    contenido: `Este sábado arranca oficialmente la Liga de Baloncesto de Caldas con la participación de 12 equipos.`,
    imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=500&fit=crop',
    categoria: 'Arena Deportiva',
    categoriaSlug: 'deportes',
    autor: autores[0],
    fecha: '2025-01-22',
    vistas: 876,
    tiempoLectura: 3,
    destacada: false,
    tags: ['Baloncesto', 'Liga', 'Caldas']
  },
  {
    id: '16',
    titulo: 'Torneo de natación reúne a 200 deportistas en Manizales',
    slug: 'torneo-natacion-manizales',
    resumen: 'Nadadores de 15 departamentos compiten en el Coliseo Mayor por cupos a competencias nacionales.',
    contenido: `El Coliseo Mayor de Manizales se convirtió en el escenario del Torneo Nacional de Natación.`,
    imagen: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=500&fit=crop',
    categoria: 'Arena Deportiva',
    categoriaSlug: 'deportes',
    autor: autores[0],
    fecha: '2025-01-21',
    vistas: 654,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Natación', 'Torneo', 'Deportes']
  },
  {
    id: '17',
    titulo: 'Los mejores cafés especiales de Manizales según expertos',
    slug: 'mejores-cafes-especiales-manizales',
    resumen: 'Una guía completa de las cafeterías que ofrecen los granos más selectos de la región.',
    contenido: `Manizales, corazón de la zona cafetera, cuenta con cafeterías de clase mundial.`,
    imagen: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=500&fit=crop',
    categoria: 'Entre Platos',
    categoriaSlug: 'comida',
    autor: autores[1],
    fecha: '2025-01-22',
    vistas: 2345,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Café', 'Cafeterías', 'Gastronomía']
  },
  {
    id: '18',
    titulo: 'Ruta gastronómica: Los mejores almuerzos ejecutivos del centro',
    slug: 'almuerzos-ejecutivos-centro',
    resumen: 'Descubre dónde comer bien y a buen precio en el corazón de la ciudad.',
    contenido: `El centro de Manizales ofrece una variada oferta de almuerzos ejecutivos para todos los bolsillos.`,
    imagen: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=500&fit=crop',
    categoria: 'Entre Platos',
    categoriaSlug: 'comida',
    autor: autores[7],
    fecha: '2025-01-20',
    vistas: 1876,
    tiempoLectura: 6,
    destacada: false,
    tags: ['Almuerzos', 'Centro', 'Restaurantes']
  },
  {
    id: '19',
    titulo: 'Nuevo food truck de hamburguesas artesanales llega a Milán',
    slug: 'food-truck-hamburguesas-milan',
    resumen: 'El emprendimiento ofrece hamburguesas gourmet con ingredientes 100% locales.',
    contenido: `Un colorido food truck se instaló en el sector de Milán con una propuesta de hamburguesas artesanales.`,
    imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=500&fit=crop',
    categoria: 'Entre Platos',
    categoriaSlug: 'comida',
    autor: autores[1],
    fecha: '2025-01-18',
    vistas: 1234,
    tiempoLectura: 3,
    destacada: false,
    tags: ['Food Truck', 'Hamburguesas', 'Milán']
  },
  {
    id: '20',
    titulo: 'Feria del Libro de Manizales confirma invitados internacionales',
    slug: 'feria-libro-manizales-invitados',
    resumen: 'Escritores de España, México y Argentina participarán en conversatorios y firmas de libros.',
    contenido: `La Feria del Libro de Manizales anunció su programación con destacados escritores internacionales.`,
    imagen: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=500&fit=crop',
    categoria: 'El Plan Manizales',
    categoriaSlug: 'eventos',
    autor: autores[1],
    fecha: '2025-01-21',
    vistas: 1543,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Feria del Libro', 'Literatura', 'Cultura']
  },
  {
    id: '21',
    titulo: 'Concierto de rock en vivo este sábado en Fondo Blanco',
    slug: 'concierto-rock-fondo-blanco',
    resumen: 'Tres bandas locales presentarán su música en una noche especial para los amantes del rock.',
    contenido: `El bar Fondo Blanco será el escenario de una noche de rock con bandas manizaleñas.`,
    imagen: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=500&fit=crop',
    categoria: 'El Plan Manizales',
    categoriaSlug: 'eventos',
    autor: autores[7],
    fecha: '2025-01-19',
    vistas: 987,
    tiempoLectura: 3,
    destacada: false,
    tags: ['Rock', 'Conciertos', 'Música']
  },
  {
    id: '22',
    titulo: 'Teatro Los Fundadores presenta obra de dramaturgo caldense',
    slug: 'teatro-fundadores-obra-caldense',
    resumen: 'La pieza teatral aborda la historia de los colonizadores antioqueños en tierras caldenses.',
    contenido: `Una nueva producción teatral que celebra la historia de Caldas se estrena en Los Fundadores.`,
    imagen: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=500&fit=crop',
    categoria: 'El Plan Manizales',
    categoriaSlug: 'eventos',
    autor: autores[1],
    fecha: '2025-01-17',
    vistas: 765,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Teatro', 'Cultura', 'Historia']
  },
  {
    id: '23',
    titulo: 'Concejo aprueba presupuesto récord para educación',
    slug: 'concejo-presupuesto-educacion',
    resumen: 'Más de $80.000 millones serán destinados a mejorar la infraestructura educativa de la ciudad.',
    contenido: `En sesión extraordinaria, el Concejo Municipal aprobó el mayor presupuesto histórico para educación.`,
    imagen: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=500&fit=crop',
    categoria: 'La Corul',
    categoriaSlug: 'politica',
    autor: autores[2],
    fecha: '2025-01-20',
    vistas: 2134,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Concejo', 'Educación', 'Presupuesto']
  },
  {
    id: '24',
    titulo: 'Gobernador anuncia nueva autopista Manizales-Medellín',
    slug: 'gobernador-autopista-manizales-medellin',
    resumen: 'El proyecto de $2 billones reducirá el tiempo de viaje a menos de 3 horas.',
    contenido: `El gobernador de Caldas presentó el proyecto de la nueva autopista que conectará con Medellín.`,
    imagen: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=500&fit=crop',
    categoria: 'La Corul',
    categoriaSlug: 'politica',
    autor: autores[2],
    fecha: '2025-01-18',
    vistas: 4532,
    tiempoLectura: 6,
    destacada: true,
    tags: ['Gobernación', 'Autopista', 'Infraestructura']
  },
  {
    id: '25',
    titulo: 'Nuevas cámaras de seguridad serán instaladas en 50 barrios',
    slug: 'camaras-seguridad-50-barrios',
    resumen: 'El plan de videovigilancia busca reducir la criminalidad en zonas vulnerables.',
    contenido: `La Alcaldía anunció la instalación de 200 nuevas cámaras de seguridad en la ciudad.`,
    imagen: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&h=500&fit=crop',
    categoria: 'La Corul',
    categoriaSlug: 'politica',
    autor: autores[2],
    fecha: '2025-01-16',
    vistas: 1876,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Seguridad', 'Cámaras', 'Alcaldía']
  },
  {
    id: '26',
    titulo: 'Nevado del Ruiz: Reabren senderos para avistamiento de fauna',
    slug: 'nevado-ruiz-senderos-fauna',
    resumen: 'Tras meses de cierre por actividad volcánica, los turistas pueden volver a disfrutar de los senderos.',
    contenido: `Parques Nacionales autorizó la reapertura de algunos senderos del Parque Los Nevados.`,
    imagen: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=500&fit=crop',
    categoria: 'Pasaporte Viajero',
    categoriaSlug: 'turismo',
    autor: autores[6],
    fecha: '2025-01-19',
    vistas: 3421,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Nevado', 'Turismo', 'Senderismo']
  },
  {
    id: '27',
    titulo: 'Recuca: La finca cafetera más visitada del eje cafetero',
    slug: 'recuca-finca-cafetera-visitada',
    resumen: 'Más de 100.000 turistas conocieron el proceso del café de la mano de arrieros cafeteros.',
    contenido: `Recuca se consolida como el destino turístico cafetero más popular de Colombia.`,
    imagen: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=500&fit=crop',
    categoria: 'Pasaporte Viajero',
    categoriaSlug: 'turismo',
    autor: autores[6],
    fecha: '2025-01-17',
    vistas: 2156,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Café', 'Turismo', 'Recuca']
  },
  {
    id: '28',
    titulo: 'Cable aéreo de Manizales cumple 15 años conectando la ciudad',
    slug: 'cable-aereo-15-anos',
    resumen: 'El sistema de transporte ha movilizado más de 50 millones de pasajeros desde su inauguración.',
    contenido: `El Cable Aéreo de Manizales celebra 15 años de operación continua al servicio de la comunidad.`,
    imagen: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=500&fit=crop',
    categoria: 'Pasaporte Viajero',
    categoriaSlug: 'turismo',
    autor: autores[6],
    fecha: '2025-01-15',
    vistas: 1543,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Cable Aéreo', 'Transporte', 'Manizales']
  },
  {
    id: '29',
    titulo: 'Emprendedoras caldenses exportan artesanías a Europa',
    slug: 'emprendedoras-artesanias-europa',
    resumen: 'Un grupo de mujeres de Salamina conquista mercados internacionales con sus tejidos tradicionales.',
    contenido: `Las artesanas de Salamina llevan sus productos tejidos a mano a tiendas de París y Berlín.`,
    imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop',
    categoria: 'Haciendo Empresa',
    categoriaSlug: 'empresa',
    autor: autores[3],
    fecha: '2025-01-17',
    vistas: 1654,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Emprendimiento', 'Artesanías', 'Exportación']
  },
  {
    id: '30',
    titulo: 'Centro comercial abrirá 50 nuevos locales este semestre',
    slug: 'centro-comercial-nuevos-locales',
    resumen: 'La expansión del mall generará más de 300 empleos directos en la ciudad.',
    contenido: `El principal centro comercial de Manizales anuncia su expansión con nuevos locales comerciales.`,
    imagen: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800&h=500&fit=crop',
    categoria: 'Haciendo Empresa',
    categoriaSlug: 'empresa',
    autor: autores[3],
    fecha: '2025-01-15',
    vistas: 2341,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Comercio', 'Empleo', 'Centro Comercial']
  },
  {
    id: '31',
    titulo: 'Mercado campesino de Chipre duplica sus ventas',
    slug: 'mercado-campesino-chipre-ventas',
    resumen: 'Los productores locales celebran el éxito del mercado dominical que ofrece productos orgánicos.',
    contenido: `El mercado campesino de Chipre se ha convertido en un referente de comercio justo y sostenible.`,
    imagen: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=500&fit=crop',
    categoria: 'Haciendo Empresa',
    categoriaSlug: 'empresa',
    autor: autores[5],
    fecha: '2025-01-13',
    vistas: 987,
    tiempoLectura: 3,
    destacada: false,
    tags: ['Mercado Campesino', 'Orgánicos', 'Chipre']
  },
  {
    id: '32',
    titulo: 'Comunidad de La Enea pide semáforo en cruce peligroso',
    slug: 'la-enea-semaforo-cruce',
    resumen: 'Residentes recolectan firmas tras varios accidentes en la intersección principal del barrio.',
    contenido: `Los habitantes de La Enea se organizan para solicitar medidas de seguridad vial.`,
    imagen: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=500&fit=crop',
    categoria: 'Palabra de Vecino',
    categoriaSlug: 'voz-ciudadana',
    autor: autores[4],
    fecha: '2025-01-16',
    vistas: 765,
    tiempoLectura: 3,
    destacada: false,
    tags: ['La Enea', 'Seguridad Vial', 'Comunidad']
  },
  {
    id: '33',
    titulo: 'Junta de acción comunal logra parque para niños en Solferino',
    slug: 'jac-parque-solferino',
    resumen: 'Después de 5 años de gestión, la comunidad celebra la inauguración del espacio recreativo.',
    contenido: `El barrio Solferino estrena parque infantil gracias al trabajo de su junta de acción comunal.`,
    imagen: 'https://images.unsplash.com/photo-1564429238117-64b1cd66ba8a?w=800&h=500&fit=crop',
    categoria: 'Palabra de Vecino',
    categoriaSlug: 'voz-ciudadana',
    autor: autores[4],
    fecha: '2025-01-14',
    vistas: 543,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Parques', 'JAC', 'Solferino']
  },
  {
    id: '34',
    titulo: 'La historia de la mujer que cuida 100 gatos callejeros',
    slug: 'mujer-cuida-gatos-callejeros',
    resumen: 'Doña Carmen dedica su pensión a alimentar y esterilizar gatos abandonados en el centro.',
    contenido: `Una historia de amor incondicional por los animales en las calles de Manizales.`,
    imagen: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=500&fit=crop',
    categoria: 'Desde el Andén',
    categoriaSlug: 'personajes',
    autor: autores[5],
    fecha: '2025-01-15',
    vistas: 3421,
    tiempoLectura: 6,
    destacada: false,
    tags: ['Animales', 'Solidaridad', 'Personajes']
  },
  {
    id: '35',
    titulo: 'El barbero más antiguo de Manizales sigue en activo a los 85 años',
    slug: 'barbero-antiguo-85-anos',
    resumen: 'Don Hernando abrió su barbería en 1965 y aún recibe clientes cada día.',
    contenido: `Casi 60 años de tijeras y conversaciones en la barbería más tradicional de la ciudad.`,
    imagen: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=500&fit=crop',
    categoria: 'Desde el Andén',
    categoriaSlug: 'personajes',
    autor: autores[5],
    fecha: '2025-01-13',
    vistas: 1876,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Barbería', 'Tradición', 'Historia']
  },
  {
    id: '36',
    titulo: 'SENA abre inscripciones para 20 programas técnicos gratuitos',
    slug: 'sena-inscripciones-programas',
    resumen: 'Los cursos incluyen tecnología, gastronomía, salud y construcción con cupos limitados.',
    contenido: `El SENA regional Caldas ofrece nuevas oportunidades de formación técnica gratuita.`,
    imagen: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop',
    categoria: 'Al Aula',
    categoriaSlug: 'educacion',
    autor: autores[3],
    fecha: '2025-01-14',
    vistas: 4532,
    tiempoLectura: 4,
    destacada: false,
    tags: ['SENA', 'Educación', 'Cursos']
  },
  {
    id: '37',
    titulo: 'Estudiantes caldenses ganan olimpiada nacional de matemáticas',
    slug: 'estudiantes-olimpiada-matematicas',
    resumen: 'Tres jóvenes de colegios públicos representarán a Colombia en competencia internacional.',
    contenido: `Orgullo caldense: estudiantes de colegios públicos brillan en las olimpiadas matemáticas.`,
    imagen: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop',
    categoria: 'Al Aula',
    categoriaSlug: 'educacion',
    autor: autores[3],
    fecha: '2025-01-12',
    vistas: 2134,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Matemáticas', 'Olimpiadas', 'Educación']
  },
  {
    id: '38',
    titulo: 'Banda de rock manizaleña firmará con disquera internacional',
    slug: 'banda-rock-disquera-internacional',
    resumen: 'Los Últimos Románticos cerrarán contrato con sello discográfico de Estados Unidos.',
    contenido: `Una banda nacida en Manizales está a punto de dar el salto a la escena internacional.`,
    imagen: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=500&fit=crop',
    categoria: 'Playlist',
    categoriaSlug: 'musica',
    autor: autores[7],
    fecha: '2025-01-13',
    vistas: 2345,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Rock', 'Música', 'Disquera']
  },
  {
    id: '39',
    titulo: 'DJ manizaleño tocará en festival de música electrónica en Berlín',
    slug: 'dj-manizaleno-berlin',
    resumen: 'El productor de 28 años ha sido seleccionado para el prestigioso Love Parade.',
    contenido: `Un talento local de la música electrónica conquista escenarios europeos.`,
    imagen: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800&h=500&fit=crop',
    categoria: 'Playlist',
    categoriaSlug: 'musica',
    autor: autores[7],
    fecha: '2025-01-11',
    vistas: 1543,
    tiempoLectura: 4,
    destacada: false,
    tags: ['DJ', 'Electrónica', 'Berlín']
  },
  {
    id: '40',
    titulo: '¿Está bien cobrar por estacionar en zonas residenciales?',
    slug: 'debate-cobro-parqueadero-residencial',
    resumen: 'La polémica medida de la alcaldía divide opiniones entre ciudadanos.',
    contenido: `Un nuevo debate ciudadano surge por las zonas de parqueo pago en barrios residenciales.`,
    imagen: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&h=500&fit=crop',
    categoria: '¿Qué Piensas?',
    categoriaSlug: 'foro',
    autor: autores[2],
    fecha: '2025-01-12',
    vistas: 2876,
    tiempoLectura: 5,
    destacada: false,
    tags: ['Parqueaderos', 'Debate', 'Ciudadanía']
  },
  {
    id: '41',
    titulo: 'Denuncian vertimiento de aguas residuales al río Chinchiná',
    slug: 'vertimiento-aguas-rio-chinchina',
    resumen: 'Ambientalistas documentan con videos la contaminación proveniente de una empresa.',
    contenido: `Ciudadanos alertan sobre contaminación ambiental en el principal río de la ciudad.`,
    imagen: 'https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?w=800&h=500&fit=crop',
    categoria: 'Ojo Ciudadano',
    categoriaSlug: 'batman',
    autor: autores[4],
    fecha: '2025-01-11',
    vistas: 3654,
    tiempoLectura: 4,
    destacada: false,
    tags: ['Medio Ambiente', 'Contaminación', 'Río Chinchiná']
  },
  {
    id: '42',
    titulo: 'Capturan a ladrones de bicicletas gracias a cámaras ciudadanas',
    slug: 'captura-ladrones-bicicletas',
    resumen: 'Vecinos del sector La Francia lograron grabar a los delincuentes y alertar a la policía.',
    contenido: `La vigilancia comunitaria ayuda a desarticular banda de robabicicletas.`,
    imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop',
    categoria: 'Ojo Ciudadano',
    categoriaSlug: 'batman',
    autor: autores[4],
    fecha: '2025-01-09',
    vistas: 4123,
    tiempoLectura: 3,
    destacada: false,
    tags: ['Seguridad', 'Captura', 'Bicicletas']
  },
]

export function getNoticiasPorCategoria(categoriaSlug: string): Noticia[] {
  return noticias.filter(n => n.categoriaSlug === categoriaSlug)
}

export function getNoticiasDestacadas(): Noticia[] {
  return noticias.filter(n => n.destacada)
}

export function getNoticiaBySlug(slug: string): Noticia | undefined {
  return noticias.find(n => n.slug === slug)
}

export function getCategoriaPorSlug(slug: string): Categoria | undefined {
  return categorias.find(c => c.slug === slug)
}

export function getNoticiasRecientes(limit: number = 6): Noticia[] {
  return [...noticias].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()).slice(0, limit)
}

export function buscarNoticias(query: string): Noticia[] {
  const lowerQuery = query.toLowerCase()
  return noticias.filter(n =>
    n.titulo.toLowerCase().includes(lowerQuery) ||
    n.resumen.toLowerCase().includes(lowerQuery) ||
    n.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}
