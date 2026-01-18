// Datos mock de noticias para el MVP
// Se puede reemplazar con datos reales del scraper después

export const mockNoticias = [
  {
    id: '1',
    titulo: 'Manizales gana campeonato regional de fútbol',
    contenido: `
      <p>En una emocionante final disputada en el estadio Palogrande, el equipo de Manizales se coronó campeón del torneo regional.</p>
      <p>El partido finalizó 2-1 a favor del equipo local, con goles de Juan Pérez y Carlos Rodríguez. Miles de aficionados celebraron en las calles de la ciudad.</p>
      <p>"Este triunfo es para toda Manizales", declaró el entrenador después del partido.</p>
    `,
    resumen: 'Manizales se coronó campeón del torneo regional de fútbol en una emocionante final en Palogrande.',
    categoria: 'deportes',
    slug: 'manizales-gana-campeonato-regional-futbol',
    autor: 'Redacción BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['fútbol', 'manizales', 'deportes'],
    vistas: 1250,
    fecha: new Date().toISOString(),
  },
  {
    id: '2',
    titulo: 'Nueva apertura: Restaurante de comida típica en el centro',
    contenido: `
      <p>El centro de Manizales cuenta con un nuevo espacio gastronómico especializado en platos típicos de la región.</p>
      <p>El restaurante "Sabores de Caldas" ofrece desde bandeja paisa hasta postres tradicionales, todo con ingredientes locales.</p>
      <p>Los precios van desde $15.000 hasta $35.000 pesos colombianos.</p>
    `,
    resumen: 'Nuevo restaurante de comida típica abrió sus puertas en el centro de Manizales.',
    categoria: 'comida',
    slug: 'nueva-apertura-restaurante-comida-tipica',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['gastronomía', 'restaurante', 'manizales'],
    vistas: 890,
    fecha: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    titulo: 'Festival de luces ilumina Manizales esta noche',
    contenido: `
      <p>El tradicional Festival de Luces de Manizales comienza esta noche con un espectáculo único.</p>
      <p>Desde las 7:00 PM, las principales calles del centro se llenarán de colores y música en vivo.</p>
      <p>Se espera la participación de más de 50.000 personas en este evento familiar.</p>
    `,
    resumen: 'El Festival de Luces de Manizales ilumina la ciudad esta noche con espectáculos y música en vivo.',
    categoria: 'eventos',
    slug: 'festival-luces-ilumina-manizales',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['festival', 'eventos', 'cultura'],
    vistas: 2100,
    fecha: new Date().toISOString(),
  },
  {
    id: '4',
    titulo: 'Alcaldía anuncia nuevas políticas de movilidad',
    contenido: `
      <p>La administración municipal presentó un nuevo plan de movilidad para mejorar el transporte público.</p>
      <p>Las medidas incluyen nuevas rutas de buses, ciclovías y mejoras en la señalización.</p>
      <p>El plan se implementará durante los próximos seis meses.</p>
    `,
    resumen: 'La alcaldía de Manizales presentó nuevas políticas de movilidad para mejorar el transporte público.',
    categoria: 'politica',
    slug: 'alcaldia-anuncia-nuevas-politicas-movilidad',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['política', 'alcaldía', 'movilidad'],
    vistas: 1560,
    fecha: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: '5',
    titulo: 'Los Nevados: destino imperdible en Caldas',
    contenido: `
      <p>El Parque Nacional Natural Los Nevados sigue siendo uno de los destinos turísticos más importantes de la región.</p>
      <p>Con más de 58.000 hectáreas, ofrece paisajes únicos de páramo y nieve perpetua.</p>
      <p>Se recomienda visitar entre enero y marzo para las mejores condiciones climáticas.</p>
    `,
    resumen: 'El Parque Nacional Natural Los Nevados es un destino turístico imperdible en Caldas con paisajes únicos.',
    categoria: 'turismo',
    slug: 'nevados-destino-imperdible-caldas',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['turismo', 'nevados', 'parques'],
    vistas: 3200,
    fecha: new Date(Date.now() - 259200000).toISOString(),
  },
  {
    id: '6',
    titulo: 'Startup manizalita recibe inversión internacional',
    contenido: `
      <p>Una startup local especializada en tecnología agrícola recibió una inversión de $500.000 USD.</p>
      <p>La empresa desarrolla soluciones de IoT para optimizar el uso del agua en cultivos.</p>
      <p>Esta inversión permitirá crear 20 nuevos empleos en la ciudad.</p>
    `,
    resumen: 'Startup manizalita de tecnología agrícola recibe inversión internacional de $500.000 USD.',
    categoria: 'empresa',
    slug: 'startup-manizalita-inversion-internacional',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['tecnología', 'startup', 'inversión'],
    vistas: 980,
    fecha: new Date(Date.now() - 345600000).toISOString(),
  },
  {
    id: '7',
    titulo: 'Vecinos organizan jornada de limpieza en el barrio',
    contenido: `
      <p>Los residentes del barrio San Rafael organizaron una jornada voluntaria de limpieza.</p>
      <p>Se recogieron más de 500 kilos de residuos y se plantaron 30 nuevos árboles.</p>
      <p>"Queremos hacer de nuestro barrio un ejemplo para la ciudad", dijo uno de los organizadores.</p>
    `,
    resumen: 'Vecinos del barrio San Rafael organizaron exitosa jornada de limpieza y reforestación.',
    categoria: 'voz-ciudadana',
    slug: 'vecinos-jornada-limpieza-barrio',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['comunidad', 'medio ambiente', 'voluntariado'],
    vistas: 450,
    fecha: new Date(Date.now() - 432000000).toISOString(),
  },
  {
    id: '8',
    titulo: 'Profesor de la Universidad de Caldas gana premio nacional',
    contenido: `
      <p>El Dr. Andrés Martínez, profesor de la Universidad de Caldas, fue reconocido con el Premio Nacional de Investigación.</p>
      <p>Su trabajo sobre biotecnología aplicada a la caficultura fue destacado entre más de 200 proyectos.</p>
      <p>El premio incluye un reconocimiento económico de $50 millones de pesos.</p>
    `,
    resumen: 'Profesor de la Universidad de Caldas gana Premio Nacional de Investigación en biotecnología.',
    categoria: 'personajes',
    slug: 'profesor-universidad-caldas-premio-nacional',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['educación', 'investigación', 'universidad'],
    vistas: 670,
    fecha: new Date(Date.now() - 518400000).toISOString(),
  },
  {
    id: '9',
    titulo: 'Nuevo programa de becas para estudiantes de bajos recursos',
    contenido: `
      <p>La Secretaría de Educación anunció un nuevo programa de becas para estudiantes de estratos 1, 2 y 3.</p>
      <p>El programa beneficiará a 500 estudiantes de Manizales con apoyo económico y académico.</p>
      <p>Las inscripciones estarán abiertas hasta el próximo 15 de marzo.</p>
    `,
    resumen: 'Nuevo programa de becas beneficiará a 500 estudiantes de bajos recursos en Manizales.',
    categoria: 'educacion',
    slug: 'nuevo-programa-becas-estudiantes',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['educación', 'becas', 'solidaridad'],
    vistas: 1850,
    fecha: new Date(Date.now() - 604800000).toISOString(),
  },
  {
    id: '10',
    titulo: 'Bandas locales se presentan en el Festival de Música',
    contenido: `
      <p>El Festival de Música de Manizales regresa con 15 bandas locales en escena.</p>
      <p>El evento se realizará el próximo fin de semana en el Parque de la Mujer.</p>
      <p>Habrá géneros que van desde rock hasta música andina colombiana.</p>
    `,
    resumen: 'Festival de Música de Manizales presenta 15 bandas locales este fin de semana.',
    categoria: 'musica',
    slug: 'bandas-locales-festival-musica',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['música', 'festival', 'cultura'],
    vistas: 1200,
    fecha: new Date().toISOString(),
  },
  {
    id: '11',
    titulo: 'Foro ciudadano: ¿Qué opinas sobre el nuevo plan de transporte?',
    contenido: `
      <p>La alcaldía invita a la ciudadanía a participar en un foro sobre el nuevo plan de transporte.</p>
      <p>El evento será el próximo miércoles a las 6:00 PM en el Centro de Convenciones.</p>
      <p>Todos los ciudadanos están invitados a compartir sus opiniones y sugerencias.</p>
    `,
    resumen: 'Foro ciudadano sobre el nuevo plan de transporte se realizará este miércoles.',
    categoria: 'foro',
    slug: 'foro-ciudadano-plan-transporte',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['participación', 'transporte', 'ciudadanía'],
    vistas: 520,
    fecha: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '12',
    titulo: 'Ciudadano reporta irregularidades en obra pública',
    contenido: `
      <p>Un ciudadano documentó y reportó posibles irregularidades en una obra pública del barrio Palermo.</p>
      <p>Las autoridades han iniciado una investigación sobre el caso.</p>
      <p>Este tipo de denuncias ciudadanas ayudan a mantener la transparencia en la administración pública.</p>
    `,
    resumen: 'Ciudadano reporta irregularidades en obra pública; autoridades inician investigación.',
    categoria: 'batman',
    slug: 'ciudadano-reporta-irregularidades-obra',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['transparencia', 'control ciudadano', 'obras públicas'],
    vistas: 2300,
    fecha: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: '13',
    titulo: 'Fundación White inicia programa de apoyo a familias',
    contenido: `
      <p>La Fundación White anunció el inicio de su nuevo programa de apoyo a familias en situación vulnerable.</p>
      <p>El programa incluye asistencia alimentaria, apoyo educativo y acompañamiento psicológico.</p>
      <p>"Dejamos huella en tu corazón", es el lema que guía esta nueva iniciativa.</p>
    `,
    resumen: 'Fundación White inicia programa de apoyo integral para familias en situación vulnerable.',
    categoria: 'fundacion-white',
    slug: 'fundacion-white-programa-apoyo-familias',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['solidaridad', 'fundación', 'apoyo social'],
    vistas: 890,
    fecha: new Date().toISOString(),
  },
  {
    id: '14',
    titulo: 'Nueva ciclovía conecta el norte con el centro de la ciudad',
    contenido: `
      <p>Se inauguró una nueva ciclovía de 5 kilómetros que conecta el sector norte con el centro.</p>
      <p>La ruta incluye señalización especial y estaciones de bicicletas públicas.</p>
      <p>Esta iniciativa busca promover la movilidad sostenible en Manizales.</p>
    `,
    resumen: 'Nueva ciclovía de 5 km conecta el norte con el centro, promoviendo movilidad sostenible.',
    categoria: 'movilidad',
    slug: 'nueva-ciclovia-conecta-norte-centro',
    autor: 'BC Noticias',
    imagenes: [],
    videos: [],
    tags: ['movilidad', 'bicicleta', 'sostenibilidad'],
    vistas: 1100,
    fecha: new Date(Date.now() - 259200000).toISOString(),
  },
]
