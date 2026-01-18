# 🚀 Guía Rápida - BC Noticias

Guía sencilla para ejecutar y usar el proyecto BC Noticias.

## 📋 Requisitos Previos

Antes de empezar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior) - [Descargar aquí](https://nodejs.org/)
- **pnpm** - Se instala automáticamente con Node.js o ejecuta: `npm install -g pnpm`

> 💡 **Nota:** El MVP funciona **sin base de datos**. Todo está listo para usar con datos de ejemplo.

## ⚡ Inicio Rápido (3 Pasos)

### Paso 1: Instalar Dependencias

Abre la terminal en la carpeta del proyecto y ejecuta:

```bash
pnpm install
```

⏱️ Esto tomará unos minutos la primera vez.

### Paso 2: Iniciar el Proyecto

Ejecuta este comando para iniciar todos los servicios:

```bash
pnpm dev
```

⏱️ Espera unos segundos hasta que veas los mensajes de "Ready".

### Paso 3: Abrir en el Navegador

Una vez que todo esté corriendo, abre tu navegador y visita:

- **BC Noticias Principal**: http://localhost:3000
- **BC Radio**: http://localhost:3001
- **Fundación White**: http://localhost:3002
- **API Backend**: http://localhost:4000

---

## 🎯 Qué Puedes Hacer

### En BC Noticias (localhost:3000)

1. **Ver todas las categorías** - Desplázate hacia abajo para ver las 13 categorías disponibles
2. **Explorar noticias** - Haz clic en "Explorar Noticias" para ver todas las noticias
3. **Chat con IA** - Haz clic en "Chat con IA" para hablar con el asistente virtual
4. **Navegar por categoría** - Haz clic en cualquier categoría (Deportes, Comida, Política, etc.)

### En BC Radio (localhost:3001)

1. **Escuchar radio** - Haz clic en el botón de play para iniciar el streaming
2. **Controlar volumen** - Usa el control deslizante de volumen
3. **Ver programación** - Desplázate hacia abajo para ver los programas del día

### En Fundación White (localhost:3002)

1. **Conocer la fundación** - Lee sobre la misión y valores
2. **Contactar** - Haz clic en "Hablar por WhatsApp" o abre el chatbot
3. **Información** - Explora las tarjetas informativas

---

## 🛠️ Comandos Útiles

### Detener el Proyecto
Presiona `Ctrl + C` en la terminal donde está corriendo

### Reiniciar el Proyecto
```bash
pnpm dev
```

### Ver solo una aplicación específica

```bash
# Solo BC Noticias
cd apps/bc-noticias && pnpm dev

# Solo BC Radio
cd apps/bc-radio && pnpm dev

# Solo Fundación White
cd apps/fundacion-white && pnpm dev

# Solo API
cd apps/api && pnpm dev
```

---

## 📊 Contenido del MVP

El MVP incluye **14 noticias de ejemplo** (una por cada categoría):
- ✅ Deportes, Comida, Eventos, Política
- ✅ Turismo, Empresa, Voz Ciudadana
- ✅ Personajes, Educación, Música
- ✅ Foro, Ojo Ciudadano, Fundación White, Movilidad

**El web scraper está pausado** para simplificar el MVP. Se puede activar después cuando se configure la base de datos.

---

## 🐛 Solución de Problemas

### Error: "puerto ya en uso"
Algún servicio ya está usando el puerto. Cierra otras aplicaciones o cambia el puerto en el archivo `package.json` de cada app.

### Error: "module not found"
Ejecuta de nuevo:
```bash
pnpm install
```

### Error: "database connection"
No deberías ver este error. El MVP funciona completamente sin base de datos usando datos de ejemplo.

### Los cambios no se ven
Refresca el navegador con `Ctrl + R` (o `Cmd + R` en Mac). Next.js recarga automáticamente, pero a veces necesitas refrescar manualmente.

---

## 📱 Estructura del Proyecto

```
bayona/
├── apps/
│   ├── bc-noticias/      ← Portal principal (puerto 3000)
│   ├── bc-radio/         ← Radio online (puerto 3001)
│   ├── fundacion-white/  ← Fundación (puerto 3002)
│   └── api/              ← Backend API (puerto 4000)
└── packages/             ← Componentes compartidos
```

---

## 💡 Consejos

1. **Mantén la terminal abierta** - El proyecto necesita estar corriendo para funcionar
2. **Revisa la terminal** - Los errores aparecen ahí si algo falla
3. **Usa las URLs correctas** - Cada aplicación tiene su propio puerto
4. **Prueba en diferentes navegadores** - Chrome, Firefox, Safari

---

## 📞 Ayuda Adicional

Si tienes problemas:
1. Revisa la terminal para ver mensajes de error
2. Verifica que todos los puertos estén disponibles
3. Asegúrate de tener Node.js instalado correctamente

---

**¡Listo! Ya puedes navegar y explorar el proyecto BC Noticias.** 🎉
