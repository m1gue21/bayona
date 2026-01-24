# Bayona Radio - Documentación Técnica de API

## Descripción General

Bayona Radio es un sistema de streaming de audio que expone una API REST para obtener información del stream, metadata de canciones, estadísticas de oyentes y control de playlist.

## Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    BAYONA RADIO                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐ │
│  │  LIQUIDSOAP  │────▶│   ICECAST    │────▶│   OYENTES    │ │
│  │  (AutoDJ)    │     │  (Streaming) │     │  (Clientes)  │ │
│  └──────────────┘     └──────────────┘     └──────────────┘ │
│         │                    │                               │
│         │                    │                               │
│         ▼                    ▼                               │
│  ┌─────────────────────────────────────┐                    │
│  │            API REST (Go)            │                    │
│  │         Puerto: 3000                │                    │
│  └─────────────────────────────────────┘                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## URLs Base

| Entorno | URL Base API | URL Stream |
|---------|--------------|------------|
| Desarrollo | `http://localhost:3000` | `http://localhost:8000/stream` |
| Producción | `https://tu-dominio.com` | `https://tu-dominio.com/stream` |

---

## Endpoints de la API

### 1. Health Check

Verifica que el servidor está funcionando.

**Endpoint:** `GET /health`

**Respuesta exitosa (200):**
```json
{
  "status": "ok",
  "service": "bayona-radio",
  "uptime": 3600.5
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `status` | string | Estado del servicio ("ok") |
| `service` | string | Nombre del servicio |
| `uptime` | float | Segundos desde que inició el servidor |

**Ejemplo curl:**
```bash
curl http://localhost:3000/health
```

---

### 2. Obtener Metadata Actual

Obtiene información de la canción que está sonando actualmente.

**Endpoint:** `GET /api/metadata`

**Respuesta exitosa (200):**
```json
{
  "title": "Nombre de la Canción",
  "artist": "Nombre del Artista",
  "album": "Nombre del Álbum",
  "cover": "https://url-de-la-caratula.jpg",
  "is_live": false,
  "updated_at": "2026-01-21T15:30:00Z"
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `title` | string | Título de la canción actual |
| `artist` | string | Artista de la canción |
| `album` | string | Álbum (puede estar vacío) |
| `cover` | string | URL de la carátula (puede estar vacío) |
| `is_live` | boolean | `true` si hay un DJ transmitiendo en vivo |
| `updated_at` | string (ISO 8601) | Timestamp de última actualización |

**Ejemplo curl:**
```bash
curl http://localhost:3000/api/metadata
```

**Ejemplo JavaScript:**
```javascript
async function getCurrentTrack() {
  const response = await fetch('http://localhost:3000/api/metadata');
  const data = await response.json();

  console.log(`Sonando: ${data.artist} - ${data.title}`);
  console.log(`En vivo: ${data.is_live ? 'Sí' : 'No'}`);

  return data;
}
```

**Ejemplo Python:**
```python
import requests

def get_current_track():
    response = requests.get('http://localhost:3000/api/metadata')
    data = response.json()

    print(f"Sonando: {data['artist']} - {data['title']}")
    print(f"En vivo: {'Sí' if data['is_live'] else 'No'}")

    return data
```

---

### 3. Obtener Estadísticas

Obtiene estadísticas del stream (oyentes, bitrate, estado).

**Endpoint:** `GET /api/stats`

**Respuesta exitosa (200):**
```json
{
  "listeners": 42,
  "peak_listeners": 128,
  "uptime_seconds": 86400,
  "stream_status": "online",
  "bitrate": 128,
  "format": "audio/mpeg"
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `listeners` | int | Número actual de oyentes conectados |
| `peak_listeners` | int | Máximo de oyentes desde que inició el stream |
| `uptime_seconds` | int | Segundos que lleva el stream activo |
| `stream_status` | string | "online" u "offline" |
| `bitrate` | int | Bitrate del stream en kbps |
| `format` | string | Formato de audio (ej: "audio/mpeg") |

**Ejemplo curl:**
```bash
curl http://localhost:3000/api/stats
```

**Ejemplo JavaScript:**
```javascript
async function getStats() {
  const response = await fetch('http://localhost:3000/api/stats');
  const data = await response.json();

  console.log(`Oyentes: ${data.listeners}`);
  console.log(`Estado: ${data.stream_status}`);

  return data;
}
```

---

### 4. Obtener Estado del Sistema

Obtiene el modo actual de transmisión (AutoDJ o Live).

**Endpoint:** `GET /api/status`

**Respuesta exitosa (200):**
```json
{
  "mode": "autodj",
  "queue_length": 3
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `mode` | string | "autodj" o "live" |
| `queue_length` | int | Número de canciones en cola de peticiones |

**Valores de `mode`:**
- `"autodj"` - Sistema automático reproduciendo playlist
- `"live"` - DJ conectado transmitiendo en vivo

**Ejemplo curl:**
```bash
curl http://localhost:3000/api/status
```

---

### 5. Obtener Playlist

Obtiene la lista de canciones disponibles en el sistema.

**Endpoint:** `GET /api/playlist`

**Respuesta exitosa (200):**
```json
{
  "tracks": [
    {
      "id": 1,
      "title": "Song Title",
      "artist": "Artist Name",
      "album": "Album Name",
      "duration_seconds": 240,
      "file_path": "/music/song.mp3",
      "play_count": 15,
      "last_played_at": "2026-01-21T14:00:00Z",
      "created_at": "2026-01-01T00:00:00Z"
    }
  ],
  "count": 1
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `tracks` | array | Lista de canciones |
| `count` | int | Total de canciones |

**Campos de cada track:**

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | int | ID único de la canción |
| `title` | string | Título |
| `artist` | string | Artista |
| `album` | string | Álbum (opcional) |
| `duration_seconds` | int | Duración en segundos |
| `file_path` | string | Ruta del archivo |
| `play_count` | int | Veces que se ha reproducido |
| `last_played_at` | string | Última reproducción |
| `created_at` | string | Fecha de creación |

**Ejemplo curl:**
```bash
curl http://localhost:3000/api/playlist
```

---

### 6. Agregar Canción a Cola de Peticiones

Agrega una canción a la cola de reproducción.

**Endpoint:** `POST /api/playlist/request`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "uri": "/music/cancion.mp3"
}
```

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `uri` | string | Sí | Ruta del archivo de audio |

**Respuesta exitosa (200):**
```json
{
  "message": "Request queued successfully",
  "uri": "/music/cancion.mp3"
}
```

**Respuesta de error (400):**
```json
{
  "error": "URI is required"
}
```

**Ejemplo curl:**
```bash
curl -X POST http://localhost:3000/api/playlist/request \
  -H "Content-Type: application/json" \
  -d '{"uri": "/music/cancion.mp3"}'
```

**Ejemplo JavaScript:**
```javascript
async function requestSong(uri) {
  const response = await fetch('http://localhost:3000/api/playlist/request', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ uri })
  });

  return await response.json();
}

// Uso
requestSong('/music/mi-cancion.mp3');
```

---

### 7. Saltar Canción Actual

Salta la canción que está sonando actualmente.

**Endpoint:** `POST /api/playlist/skip`

**Respuesta exitosa (200):**
```json
{
  "message": "Track skipped"
}
```

**Respuesta de error (500):**
```json
{
  "error": "Failed to skip track"
}
```

**Ejemplo curl:**
```bash
curl -X POST http://localhost:3000/api/playlist/skip
```

---

## Consumir el Stream de Audio

### URL del Stream

```
http://localhost:8000/stream
```

El stream es **MP3 a 128kbps**, compatible con cualquier reproductor de audio.

### Ejemplo HTML5 Audio

```html
<audio id="radio-player" controls>
  <source src="http://localhost:8000/stream" type="audio/mpeg">
</audio>

<script>
  const player = document.getElementById('radio-player');

  // Play
  player.play();

  // Pause
  player.pause();

  // Ajustar volumen (0.0 a 1.0)
  player.volume = 0.8;
</script>
```

### Ejemplo JavaScript Avanzado

```javascript
class RadioPlayer {
  constructor(streamUrl) {
    this.audio = new Audio();
    this.streamUrl = streamUrl;
    this.isPlaying = false;
  }

  play() {
    // Agregar timestamp para evitar cache
    this.audio.src = `${this.streamUrl}?t=${Date.now()}`;
    this.audio.play();
    this.isPlaying = true;
  }

  stop() {
    this.audio.pause();
    this.audio.src = '';  // Liberar conexión
    this.isPlaying = false;
  }

  setVolume(value) {
    // value: 0 a 100
    this.audio.volume = value / 100;
  }
}

// Uso
const radio = new RadioPlayer('http://localhost:8000/stream');
radio.play();
radio.setVolume(80);
```

### Ejemplo Python (para grabar o procesar)

```python
import requests

def stream_radio(output_file):
    url = 'http://localhost:8000/stream'

    with requests.get(url, stream=True) as r:
        with open(output_file, 'wb') as f:
            for chunk in r.iter_content(chunk_size=8192):
                f.write(chunk)

# Grabar 10 segundos
# stream_radio('grabacion.mp3')
```

### Ejemplo con VLC (línea de comandos)

```bash
# Reproducir
vlc http://localhost:8000/stream

# Grabar a archivo
cvlc http://localhost:8000/stream --sout file/mp3:grabacion.mp3
```

---

## Polling de Metadata

Para mantener actualizada la información de la canción actual, se recomienda hacer polling cada 10-30 segundos.

### Ejemplo JavaScript con Polling

```javascript
class RadioMetadata {
  constructor(apiBase, interval = 10000) {
    this.apiBase = apiBase;
    this.interval = interval;
    this.callbacks = [];
  }

  onUpdate(callback) {
    this.callbacks.push(callback);
  }

  async fetchMetadata() {
    try {
      const response = await fetch(`${this.apiBase}/api/metadata`);
      const data = await response.json();

      this.callbacks.forEach(cb => cb(data));

      return data;
    } catch (error) {
      console.error('Error fetching metadata:', error);
    }
  }

  start() {
    this.fetchMetadata();
    this.intervalId = setInterval(() => this.fetchMetadata(), this.interval);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}

// Uso
const metadata = new RadioMetadata('http://localhost:3000');

metadata.onUpdate((data) => {
  document.getElementById('now-playing').textContent =
    `${data.artist} - ${data.title}`;

  document.getElementById('live-badge').style.display =
    data.is_live ? 'block' : 'none';
});

metadata.start();
```

---

## Conexión como DJ en Vivo

Para transmitir en vivo, un DJ puede conectarse usando software como BUTT, OBS, o Mixxx.

### Parámetros de Conexión

| Parámetro | Valor |
|-----------|-------|
| **Servidor** | `localhost` (o IP del servidor) |
| **Puerto** | `8001` |
| **Mount Point** | `/live` |
| **Password** | (configurada en .env como `ICECAST_SOURCE_PASSWORD`) |
| **Formato** | MP3 128kbps recomendado |

### Comportamiento

1. Cuando un DJ se conecta, el sistema cambia automáticamente de AutoDJ a Live
2. El endpoint `/api/metadata` retornará `"is_live": true`
3. El endpoint `/api/status` retornará `"mode": "live"`
4. Cuando el DJ se desconecta, vuelve automáticamente a AutoDJ

---

## Códigos de Estado HTTP

| Código | Significado |
|--------|-------------|
| 200 | Éxito |
| 400 | Error en la petición (parámetros inválidos) |
| 500 | Error interno del servidor |

---

## Ejemplo de Integración Completa

```javascript
class BayonaRadioClient {
  constructor(apiUrl, streamUrl) {
    this.apiUrl = apiUrl;
    this.streamUrl = streamUrl;
    this.audio = new Audio();
  }

  // Stream
  play() {
    this.audio.src = `${this.streamUrl}?t=${Date.now()}`;
    return this.audio.play();
  }

  stop() {
    this.audio.pause();
    this.audio.src = '';
  }

  setVolume(percent) {
    this.audio.volume = Math.max(0, Math.min(100, percent)) / 100;
  }

  // API
  async getMetadata() {
    const res = await fetch(`${this.apiUrl}/api/metadata`);
    return res.json();
  }

  async getStats() {
    const res = await fetch(`${this.apiUrl}/api/stats`);
    return res.json();
  }

  async getStatus() {
    const res = await fetch(`${this.apiUrl}/api/status`);
    return res.json();
  }

  async getPlaylist() {
    const res = await fetch(`${this.apiUrl}/api/playlist`);
    return res.json();
  }

  async requestSong(uri) {
    const res = await fetch(`${this.apiUrl}/api/playlist/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uri })
    });
    return res.json();
  }

  async skipTrack() {
    const res = await fetch(`${this.apiUrl}/api/playlist/skip`, {
      method: 'POST'
    });
    return res.json();
  }
}

// Uso
const radio = new BayonaRadioClient(
  'http://localhost:3000',
  'http://localhost:8000/stream'
);

// Reproducir
await radio.play();

// Obtener canción actual
const track = await radio.getMetadata();
console.log(`Sonando: ${track.artist} - ${track.title}`);

// Ver oyentes
const stats = await radio.getStats();
console.log(`Oyentes: ${stats.listeners}`);
```

---

## Notas Importantes

1. **CORS**: La API tiene CORS habilitado para todas las origins (`*`). En producción considera restringirlo.

2. **Cache**: El stream no debe ser cacheado. Agrega un timestamp al URL para evitar problemas.

3. **Reconexión**: Si el stream se desconecta, espera unos segundos antes de reconectar para evitar sobrecargar el servidor.

4. **Rate Limiting**: No hay rate limiting implementado actualmente. Evita hacer más de 1 petición por segundo al API.

5. **Autenticación**: Actualmente no hay autenticación en los endpoints. El endpoint `/api/playlist/skip` debería protegerse en producción.
