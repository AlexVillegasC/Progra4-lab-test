// ============================================================
// Paso 3 — Punto de entrada con RouterProvider
//
// En lugar de renderizar <App /> directamente, usamos
// <RouterProvider> que recibe el objeto router creado en
// routes.jsx. Esto le dice a React: "el router controla
// qué componente se muestra según la URL actual."
// ============================================================

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './routes'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
