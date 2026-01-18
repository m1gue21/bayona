# Guía de Instalación - BC Noticias MVP

## Requisitos Previos

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL >= 14.0

## Instalación

### 1. Instalar dependencias

```bash
pnpm install
```

### 2. Configurar Base de Datos

Crea una base de datos PostgreSQL:

```sql
CREATE DATABASE bcnoticias;
```

### 3. Configurar Variables de Entorno

Copia el archivo de ejemplo y configura las variables:

```bash
cp .env.local.example .env.local
cp apps/api/.env.example apps/api/.env
```

Edita `apps/api/.env` y configura:
- `DATABASE_URL`: URL de conexión a PostgreSQL
- `OPENAI_API_KEY`: Tu API key de OpenAI (opcional para el chat IA)
- `JWT_SECRET`: Secreto para JWT (genera uno aleatorio)
- `STREAM_URL`: URL del stream de radio (si ya lo tienes configurado)

### 4. Configurar Prisma

```bash
cd apps/api
pnpm prisma generate
pnpm prisma migrate dev --name init
```

### 5. Iniciar Desarrollo

Desde la raíz del proyecto:

```bash
# Iniciar todos los servicios
pnpm dev

# O iniciar individualmente:
cd apps/bc-noticias && pnpm dev    # Puerto 3000
cd apps/bc-radio && pnpm dev        # Puerto 3001
cd apps/fundacion-white && pnpm dev # Puerto 3002
cd apps/api && pnpm dev             # Puerto 4000
```

## URLs de Desarrollo

- BC Noticias: http://localhost:3000
- BC Radio: http://localhost:3001
- Fundación White: http://localhost:3002
- API: http://localhost:4000

## Próximos Pasos

1. Configurar autenticación real
2. Integrar servicio de streaming para BC Radio
3. Configurar OpenAI para el chat IA y constructor automático
4. Añadir más funcionalidades según las necesidades
