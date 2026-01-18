# Web Scraper - BC Noticias

Este documento explica cómo usar el web scraper para importar contenido de bcnoticias.com.co a la base de datos.

## 📋 Descripción

El scraper extrae automáticamente:
- Títulos de noticias
- Contenido completo
- Resúmenes
- Imágenes
- Videos
- Categorías/Tags
- Fechas y autores
- URLs originales

## 🚀 Uso

### Opción 1: Endpoint API (Recomendado)

#### Ejecutar en background (async)
```bash
curl -X POST http://localhost:4000/api/scraper/run \
  -H "Content-Type: application/json" \
  -d '{"limit": 50}'
```

#### Ejecutar y esperar resultado (sync)
```bash
curl -X POST http://localhost:4000/api/scraper/run-sync \
  -H "Content-Type: application/json" \
  -d '{"limit": 10}'
```

### Opción 2: Desde el código

```typescript
import { scrapeAndSave } from './services/scraper'

// Ejecutar scraper
const result = await scrapeAndSave(50) // Limitar a 50 artículos
console.log(`Exitosos: ${result.success}, Errores: ${result.errors}`)
```

## ⚙️ Configuración

### Límites
- **run**: Máximo 100 artículos (ejecuta en background)
- **run-sync**: Máximo 50 artículos (espera resultado)

### Parámetros
- `limit`: Número de artículos a scrapear (default: 50)

## 🔍 Cómo funciona

1. **Scraping de Homepage**: Obtiene todos los enlaces de artículos de la página principal
2. **Procesamiento**: Para cada enlace:
   - Extrae título, contenido, imágenes, videos
   - Identifica categoría basándose en tags o URL
   - Genera slug único
   - Normaliza datos
3. **Guardado**: Inserta en la base de datos (evita duplicados por slug)

## 📊 Mapeo de Categorías

El scraper mapea automáticamente las categorías del sitio a nuestras categorías:

| Sitio Original | Categoría Interna |
|---------------|------------------|
| Deportes, Deporte, Arena Deportiva | `deportes` |
| Comida, Gastronomía, Entre Platos | `comida` |
| Eventos, El Plan Manizales | `eventos` |
| Política, La Corul | `politica` |
| Turismo, Pasaporte Viajero | `turismo` |
| Empresa, Haciendo Empresa | `empresa` |
| Voz Ciudadana, Palabra de Vecino | `voz-ciudadana` |
| Personajes, Desde el Andén | `personajes` |
| Educación, Al Aula | `educacion` |
| Música, Playlist | `musica` |
| Foro, Qué Piensas | `foro` |
| Ojo Ciudadano, Batman | `batman` |
| Movilidad | `movilidad` |
| Fundación White | `fundacion-white` |

Si no se encuentra categoría, se asigna `politica` por defecto.

## ⚠️ Consideraciones

1. **Rate Limiting**: El scraper espera 1 segundo entre requests para no sobrecargar el servidor
2. **Duplicados**: Se evitan duplicados usando el slug único
3. **Errores**: Si un artículo falla, continúa con el siguiente
4. **Usuario por defecto**: Se crea automáticamente un usuario "Scraper BC Noticias" si no existe

## 🛠️ Troubleshooting

### El scraper no encuentra artículos
- Verifica que el sitio esté accesible
- Revisa la estructura HTML del sitio (puede haber cambiado)
- Ajusta los selectores en `scraper.ts`

### Errores de conexión
- Verifica tu conexión a internet
- El sitio puede estar bloqueando requests
- Considera usar un User-Agent diferente

### Categorías incorrectas
- Revisa el mapeo en `categoriaMap` dentro de `scraper.ts`
- Ajusta según las categorías reales del sitio

## 📝 Notas

- El scraper respeta los términos de uso del sitio
- Se recomienda ejecutar durante horas de bajo tráfico
- Los datos se guardan en PostgreSQL usando Prisma
- Las imágenes y videos se guardan como URLs (no se descargan)
