# 🧭 Cómo Navegar el Proyecto BC Noticias

Guía visual para navegar todas las funcionalidades del proyecto.

## 🗺️ Mapa del Proyecto

```
┌─────────────────────────────────────────────────────────┐
│                    BC NOTICIAS MVP                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ BC Noticias  │  │  BC Radio    │  │ Fundación    │ │
│  │  Puerto 3000 │  │  Puerto 3001 │  │ Puerto 3002  │ │
│  │              │  │              │  │              │ │
│  │  • Noticias  │  │  • Streaming │  │  • Info      │ │
│  │  • Chat IA   │  │  • 24/7      │  │  • Chatbot   │ │
│  │  • 13 Categ. │  │  • Player    │  │  • WhatsApp  │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                         │
│            ┌──────────────────────────┐                │
│            │    API Backend           │                │
│            │    Puerto 4000           │                │
│            │                          │                │
│            │  • Noticias API          │                │
│            │  • Chat IA               │                │
│            │  • Scraper               │                │
│            │  • Admin Panel           │                │
│            └──────────────────────────┘                │
└─────────────────────────────────────────────────────────┘
```

---

## 📍 BC Noticias (localhost:3000)

### Página Principal
```
┌─────────────────────────────────────────────┐
│  [Header] BC Noticias  [Navegación]        │
├─────────────────────────────────────────────┤
│                                             │
│  ╔═══════════════════════════════════╗     │
│  ║   HERO SECTION                    ║     │
│  ║   "Noticias de la Tierra"         ║     │
│  ║   [Explorar] [Chat IA]            ║     │
│  ╚═══════════════════════════════════╝     │
│                                             │
│  📂 CATEGORÍAS                              │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐              │
│  │⚽  │ │🍽️ │ │🎉 │ │🏛️ │              │
│  │Dep.│ │Com.│ │Eve.│ │Pol.│              │
│  └────┘ └────┘ └────┘ └────┘              │
│  ... (13 categorías en total)              │
│                                             │
│  [Footer con enlaces]                       │
└─────────────────────────────────────────────┘
```

### Páginas Disponibles:

1. **Página Principal** (`/`)
   - Hero con llamados a la acción
   - Grid de 13 categorías
   - Footer con información

2. **Todas las Noticias** (`/noticias`)
   - Lista completa de noticias
   - Filtros por categoría
   - Paginación

3. **Chat con IA** (`/chat-ia`)
   - Interfaz de chat
   - Preguntas sobre noticias
   - Historial de conversación

4. **Categorías** (`/categoria/[slug]`)
   - Noticias filtradas por categoría
   - Ejemplos:
     - `/categoria/deportes`
     - `/categoria/comida`
     - `/categoria/politica`

---

## 📻 BC Radio (localhost:3001)

```
┌─────────────────────────────────────────────┐
│  [Header] BC Radio - Bese la Radio         │
├─────────────────────────────────────────────┤
│                                             │
│          ┌──────────────┐                  │
│          │   📻         │                  │
│          │  [Logo]      │                  │
│          └──────────────┘                  │
│                                             │
│     BC Radio Online - Streaming 24/7       │
│                                             │
│     [⏮️]  [▶️ PLAY]  [⏭️]                 │
│                                             │
│     🔴 EN VIVO                              │
│                                             │
│     Volumen: [━━━━━━━━━━] 70%              │
│                                             │
│  ┌────────┐ ┌────────┐ ┌────────┐         │
│  │  24/7  │ │ Gratis │ │ Maniz. │         │
│  └────────┘ └────────┘ └────────┘         │
│                                             │
│  📅 PROGRAMACIÓN                            │
│  • Buenos Días (06:00-10:00)               │
│  • Mediodía (10:00-14:00)                  │
│  ...                                        │
└─────────────────────────────────────────────┘
```

### Funcionalidades:
- ✅ Player de streaming
- ✅ Controles de reproducción
- ✅ Control de volumen
- ✅ Programación diaria
- ✅ Estado en vivo

---

## 💚 Fundación White (localhost:3002)

```
┌─────────────────────────────────────────────┐
│  [Header] Fundación White                  │
├─────────────────────────────────────────────┤
│                                             │
│  ╔═══════════════════════════════════╗     │
│  ║  "Dejamos huella en tu corazón"   ║     │
│  ║  Responsabilidad Social            ║     │
│  ║  [WhatsApp] [Chatbot]              ║     │
│  ╚═══════════════════════════════════╝     │
│                                             │
│  💚 NUESTRA MISIÓN                          │
│  ┌────────┐ ┌────────┐                     │
│  │ 💚     │ │ 🤝     │                     │
│  │Comprom │ │Trabajo │                     │
│  │Social  │ │Equipo  │                     │
│  └────────┘ └────────┘                     │
│  ┌────────┐ ┌────────┐                     │
│  │ 🌱     │ │ ❤️     │                     │
│  │Sosteni │ │Corazón │                     │
│  │bilidad │ │        │                     │
│  └────────┘ └────────┘                     │
│                                             │
│  [CTA: Contactar por WhatsApp]             │
│                                             │
│  💬 [Chatbot flotante] ─┐                  │
│                         │                  │
│                         ▼                  │
│  ┌──────────────────────┐                 │
│  │ Chatbot Fundación    │                 │
│  │ • Hablar WhatsApp    │                 │
│  │ • Info programas     │                 │
│  │ • Cómo colaborar     │                 │
│  └──────────────────────┘                 │
└─────────────────────────────────────────────┘
```

---

## 🔧 Navegación Rápida

### Desde el Navegador:

1. **Inicia el proyecto**:
   ```bash
   pnpm dev
   ```

2. **Abre múltiples pestañas**:
   - Tab 1: http://localhost:3000 (BC Noticias)
   - Tab 2: http://localhost:3001 (BC Radio)
   - Tab 3: http://localhost:3002 (Fundación White)

3. **Prueba las funcionalidades**:
   - Haz clic en las categorías
   - Prueba el chat IA
   - Escucha la radio
   - Explora Fundación White

---

## ⌨️ Atajos de Teclado

- **Ctrl + R** (Cmd + R en Mac): Refrescar página
- **Ctrl + C** (en terminal): Detener el proyecto
- **Ctrl + Click**: Abrir enlace en nueva pestaña

---

## 🎯 Flujos de Usuario

### Flujo 1: Leer Noticias
```
Inicio → Categoría (ej: Deportes) → Ver noticias → Leer artículo
```

### Flujo 2: Chat con IA
```
Inicio → "Chat con IA" → Escribir pregunta → Ver respuesta
```

### Flujo 3: Escuchar Radio
```
BC Radio → Clic en Play → Ajustar volumen → Ver programación
```

### Flujo 4: Contactar Fundación
```
Fundación White → "Hablar WhatsApp" → Abre WhatsApp
```

---

## 📱 Responsive Design

El proyecto se adapta automáticamente a:
- 📱 **Móvil** (< 768px)
- 📱 **Tablet** (768px - 1024px)
- 💻 **Desktop** (> 1024px)

Prueba cambiar el tamaño de la ventana del navegador para ver cómo se adapta.

---

## 🔍 Buscar Contenido

Actualmente, usa:
- **Navegación por categorías** en la página principal
- **Chat IA** para hacer preguntas sobre noticias
- **Scroll** para ver más contenido

---

**¡Explora y disfruta el proyecto!** 🎉
