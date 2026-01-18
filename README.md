# BC Noticias - MVP Completo

Plataforma completa de noticias y medios para Oscar Bayona - BC Noticias.

## ⚡ Inicio Rápido para Cliente

**¿Primera vez usando el proyecto?** → Ve a **[GUIA_RAPIDA.md](./GUIA_RAPIDA.md)** para una guía paso a paso simple.

**🚀 MVP Simplificado - Funciona SIN base de datos:**
```bash
pnpm install    # Instalar dependencias
pnpm dev        # Iniciar proyecto (NO necesita PostgreSQL)
```
Luego abre: http://localhost:3000 en tu navegador

✅ **14 noticias de ejemplo** incluidas  
✅ **Todo funciona** con datos mock  
✅ **Sin configuración** de base de datos necesaria  

Ver **[MVP_SIMPLIFICADO.md](./MVP_SIMPLIFICADO.md)** para más detalles.

---

## 🏗️ Arquitectura

Monorepo con microservicios frontend y backend unificado.

### Microservicios Frontend

- **BC Noticias** - Plataforma principal de noticias con IA (Puerto 3000)
- **BC Radio** - Streaming 24/7 (Puerto 3001)
- **Fundación White** - Landing page informativa (Puerto 3002)
- **Canal B** - Canal de noticias Manizales

### Backend

- **API Gateway** - Punto de entrada único (Puerto 4000)
- **Servicios** - Noticias, Radio, Chat IA, Usuarios, Contenido
- **Web Scraper** - Importación automática de contenido de bcnoticias.com.co

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
pnpm install

# Desarrollo (todos los servicios)
pnpm dev

# Desarrollo individual
cd apps/bc-noticias && pnpm dev
cd apps/bc-radio && pnpm dev
cd apps/fundacion-white && pnpm dev
cd apps/api && pnpm dev
```

## 📁 Estructura

```
bayona/
├── apps/
│   ├── bc-noticias/      # Portal principal de noticias
│   ├── bc-radio/         # Plataforma de streaming
│   ├── fundacion-white/  # Landing page fundación
│   └── api/              # Backend API Gateway
│       └── src/
│           ├── services/
│           │   └── scraper.ts  # Web scraper
│           └── routes/
│               └── scraper.ts  # Endpoints del scraper
├── packages/
│   ├── ui/               # Componentes compartidos
│   ├── config/           # Configuraciones compartidas
│   └── types/            # Tipos TypeScript compartidos
└── package.json
```

## 🛠️ Tecnologías

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, PostgreSQL, Prisma
- **IA**: OpenAI/Claude para chat y generación de contenido
- **Scraping**: Cheerio, Axios
- **Streaming**: HLS/WebRTC para radio
- **Monorepo**: Turborepo, pnpm workspaces

## 🎨 Diseño

Todas las aplicaciones utilizan Tailwind CSS con:
- Diseño moderno y responsive
- Gradientes y efectos visuales
- Animaciones suaves
- Paleta de colores corporativa (Azul, Blanco, Dorado)
- Componentes reutilizables

## 📊 Web Scraper

El sistema incluye un web scraper para importar contenido de bcnoticias.com.co:

```bash
# Ejecutar scraper (async)
curl -X POST http://localhost:4000/api/scraper/run \
  -H "Content-Type: application/json" \
  -d '{"limit": 50}'

# Ejecutar scraper (sync)
curl -X POST http://localhost:4000/api/scraper/run-sync \
  -H "Content-Type: application/json" \
  -d '{"limit": 10}'
```

Ver [SCRAPER.md](./SCRAPER.md) para más detalles.

## 📝 Categorías

1. Movilidad BC
2. Arena Deportiva
3. Entre Platos
4. El Plan Manizales
5. La Corul (Política)
6. Pasaporte Viajero
7. Haciendo Empresa
8. Palabra de Vecino
9. Desde el Andén
10. Al Aula
11. Playlist + Radio
12. ¿Qué Piensas? (Foro)
13. Ojo Ciudadano (BATMAN)
14. Fundación White

## 🧪 Testing

Sistema completo de pruebas automatizadas:

```bash
# Ejecutar todos los tests
pnpm test

# Tests en modo watch
pnpm test:watch

# Tests con coverage
pnpm test:coverage
```

Ver [TESTING.md](./TESTING.md) para documentación completa de testing.

## 🔧 Configuración

Ver [INSTALL.md](./INSTALL.md) para instrucciones detalladas de instalación.

## 📝 Licencia

Privado - BC Noticias © 2024
