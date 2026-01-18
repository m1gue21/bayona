# Guía de Testing - BC Noticias

Sistema completo de pruebas automatizadas para el monorepo.

## 🧪 Estructura de Testing

```
apps/
├── api/
│   ├── src/
│   │   ├── __tests__/
│   │   │   ├── setup.ts
│   │   │   ├── services/
│   │   │   │   └── scraper.test.ts
│   │   │   └── routes/
│   │   │       ├── noticias.test.ts
│   │   │       └── scraper.test.ts
│   │   └── ...
│   └── jest.config.js
├── bc-noticias/
│   ├── src/
│   │   ├── __tests__/
│   │   │   └── app/
│   │   │       ├── page.test.tsx
│   │   │       └── noticias/page.test.tsx
│   │   └── ...
│   └── jest.config.js
packages/
└── ui/
    ├── src/
    │   ├── __tests__/
    │   │   ├── setup.ts
    │   │   └── Button.test.tsx
    │   └── ...
    └── jest.config.js
```

## 🚀 Ejecutar Tests

### Todos los tests

```bash
pnpm test
```

### Tests en modo watch

```bash
pnpm test:watch
```

### Tests con coverage

```bash
pnpm test:coverage
```

### Tests individuales

```bash
# Backend API
cd apps/api && pnpm test

# BC Noticias
cd apps/bc-noticias && pnpm test

# UI Components
cd packages/ui && pnpm test
```

## 📊 Coverage

El coverage se genera en:
- `apps/api/coverage/`
- `apps/bc-noticias/coverage/`
- `packages/ui/coverage/`

Abre `coverage/lcov-report/index.html` en tu navegador para ver el reporte detallado.

## 🧩 Tipos de Tests

### 1. Unit Tests (Backend)

Pruebas unitarias para servicios y utilidades:

```typescript
// apps/api/src/__tests__/services/scraper.test.ts
describe('Scraper Service', () => {
  it('should normalize categories correctly', () => {
    // Test implementation
  })
})
```

### 2. Integration Tests (API Routes)

Pruebas de integración para endpoints:

```typescript
// apps/api/src/__tests__/routes/noticias.test.ts
describe('Noticias Routes', () => {
  it('should return list of noticias', async () => {
    // Test implementation
  })
})
```

### 3. Component Tests (React)

Pruebas de componentes React:

```typescript
// apps/bc-noticias/src/__tests__/app/page.test.tsx
describe('Home Page', () => {
  it('should render BC Noticias title', () => {
    // Test implementation
  })
})
```

## 🔧 Configuración

### Jest (Backend)

Configurado en `apps/api/jest.config.js`:
- Usa `ts-jest` para TypeScript
- Entorno Node.js
- Mocks de Prisma

### Jest (Frontend)

Configurado en `apps/bc-noticias/jest.config.js`:
- Usa `next/jest` para Next.js
- Entorno jsdom para React
- Mocks de Next.js router y axios

## 📝 Escribir Nuevos Tests

### Ejemplo: Test de Componente

```typescript
import { render, screen } from '@testing-library/react'
import MyComponent from '../MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

### Ejemplo: Test de API Route

```typescript
import request from 'supertest'
import express from 'express'
import myRouter from '../../routes/my'

const app = express()
app.use(express.json())
app.use('/api/my', myRouter)

describe('My Route', () => {
  it('should return 200', async () => {
    const response = await request(app)
      .get('/api/my')
      .expect(200)
  })
})
```

## 🎯 Mejores Prácticas

1. **Nombres descriptivos**: Usa nombres claros para describe e it
2. **Arrange-Act-Assert**: Estructura tus tests en estas 3 fases
3. **Mocking**: Mock external dependencies (APIs, DB, etc.)
4. **Coverage**: Mantén coverage alto (>80% recomendado)
5. **Tests independientes**: Cada test debe poder ejecutarse solo
6. **Cleanup**: Limpia mocks entre tests

## 🐛 Debugging Tests

### Ver output detallado

```bash
pnpm test --verbose
```

### Ejecutar un test específico

```bash
pnpm test -- -t "test name"
```

### Debug con Node inspector

```bash
node --inspect-brk node_modules/.bin/jest --runInBand
```

## 📚 Recursos

- [Jest Documentation](https://jestjs.io/)
- [Testing Library](https://testing-library.com/)
- [Next.js Testing](https://nextjs.org/docs/testing)
- [Supertest](https://github.com/visionmedia/supertest)
