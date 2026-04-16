---
name: Add TanStack Router
overview: Agregar TanStack Router al proyecto React existente usando routing basado en codigo (code-based routing), convirtiendo los 3 componentes existentes (SaludoClase, QuizComponent, BuscarPokemon) en rutas navegables.
todos:
  - id: install-dep
    content: "Paso 1: npm install @tanstack/react-router"
    status: pending
  - id: create-routes
    content: "Paso 2: Crear src/routes.jsx con rootRoute, rutas hijas y router"
    status: pending
  - id: update-main
    content: "Paso 3: Modificar main.jsx para usar RouterProvider"
    status: pending
  - id: update-app
    content: "Paso 4: Simplificar App.jsx"
    status: pending
  - id: verify
    content: Verificar que la app compila y navega correctamente
    status: pending
isProject: false
---

# Agregar TanStack Router al proyecto

## Contexto actual

El proyecto tiene 3 componentes en `src/Components/` pero solo `QuizComponent` esta montado en `App.jsx`. Con TanStack Router, cada componente se convierte en una ruta navegable:


| Ruta | Componente |
| ---- | ---------- |


- `/` - `SaludoClase` (pagina principal)
- `/quiz` - `QuizComponent`
- `/pokemon` - `BuscarPokemon`

## Arquitectura del Router

```mermaid
graph TD
    main["main.jsx"] -->|"RouterProvider"| router["createRouter()"]
    router --> rootRoute["rootRoute (Layout + Outlet)"]
    rootRoute --> indexRoute["/ → SaludoClase"]
    rootRoute --> quizRoute["/quiz → QuizComponent"]
    rootRoute --> pokemonRoute["/pokemon → BuscarPokemon"]
```



## Pasos de implementacion

Cada archivo modificado/creado llevara un comentario numerado con descripcion educativa, segun pidio el usuario.

### Paso 1 - Instalar la dependencia

Ejecutar `npm install @tanstack/react-router` en el directorio del proyecto.

### Paso 2 - Crear el archivo de rutas `src/routes.jsx`

Archivo nuevo que contiene toda la configuracion del router:

- **2a)** Importar `createRootRoute`, `createRoute`, `createRouter` de `@tanstack/react-router`
- **2b)** Crear el `rootRoute` con `createRootRoute` - este define el layout compartido (barra de navegacion + `<Outlet />` donde se renderizan las rutas hijas)
- **2c)** Crear 3 rutas hijas con `createRoute`: `indexRoute` (`/`), `quizRoute` (`/quiz`), `pokemonRoute` (`/pokemon`)
- **2d)** Construir el arbol de rutas con `rootRoute.addChildren([...])` y crear el router con `createRouter`
- **2e)** Exportar el `router`

### Paso 3 - Modificar `src/main.jsx`

Reemplazar `<App />` por `<RouterProvider router={router} />`. Este es el punto de entrada que conecta el router con React.

Archivo actual: [src/main.jsx](src/main.jsx)

```jsx
import { RouterProvider } from '@tanstack/react-router'
import { router } from './routes'

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
```

### Paso 4 - Actualizar `src/App.jsx` (opcional, se puede conservar limpio)

`App.jsx` ya no sera el punto de entrada visual. El layout principal vivira en el `rootRoute` dentro de `routes.jsx`. Se puede simplificar o dejar como referencia.

### Resumen de archivos tocados

- `package.json` - nueva dependencia (via npm install)
- `src/routes.jsx` - **nuevo** - definicion de rutas y router
- `src/main.jsx` - usar `RouterProvider` en lugar de `<App />`
- `src/App.jsx` - simplificar (el layout se mueve al rootRoute)

