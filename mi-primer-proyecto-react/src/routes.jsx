// ============================================================
// Paso 2 — Definición de rutas con TanStack Router
//
// TanStack Router usa un enfoque "code-based" donde cada ruta
// se define como un objeto JS. Esto nos da autocompletado,
// type-safety y control total sobre el árbol de rutas.
//
// Conceptos clave:
//   • createRootRoute  → crea la ruta raíz (layout global)
//   • createRoute      → crea una ruta hija
//   • createRouter     → une todo en un router listo para usar
//   • <Outlet />       → placeholder donde se renderizan las rutas hijas
//   • <Link />         → navegación declarativa (como <a> pero SPA)
// ============================================================

import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
} from '@tanstack/react-router'

import SaludoClase from './Components/SaludoClase'
import QuizComponent from './Components/QuizComponent'
import BuscarPokemon from './Components/BuscarPokemon'
import './App.css'

// --------------------------------------------------
// Paso 2a — Root Route (Layout global)
//
// El rootRoute define lo que se ve SIEMPRE en pantalla,
// sin importar en qué ruta estemos. Aquí colocamos la
// barra de navegación y el <Outlet /> que muestra la
// ruta activa.
// --------------------------------------------------
const rootRoute = createRootRoute({
  component: function RootLayout() {
    return (
      <>
        <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
          <Link to="/" activeProps={{ style: { fontWeight: 'bold' } }}>
            Inicio
          </Link>
          <Link to="/quiz" activeProps={{ style: { fontWeight: 'bold' } }}>
            Quiz
          </Link>
          <Link to="/pokemon" activeProps={{ style: { fontWeight: 'bold' } }}>
            Pokémon
          </Link>
        </nav>

        <section id="center">
          <Outlet />
        </section>
      </>
    )
  },
})

// --------------------------------------------------
// Paso 2b — Rutas hijas
//
// Cada createRoute recibe:
//   • getParentRoute → función que retorna la ruta padre
//   • path           → segmento de URL (o "/" para index)
//   • component      → componente React a renderizar
// --------------------------------------------------
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: SaludoClase,
})

const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/quiz',
  component: QuizComponent,
})

const pokemonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/pokemon',
  component: BuscarPokemon,
})

// --------------------------------------------------
// Paso 2c — Árbol de rutas y creación del Router
//
// addChildren() conecta las rutas hijas al rootRoute.
// createRouter() recibe el árbol completo y devuelve
// el objeto router que se pasa a <RouterProvider>.
// --------------------------------------------------
const routeTree = rootRoute.addChildren([indexRoute, quizRoute, pokemonRoute])

export const router = createRouter({ routeTree })
