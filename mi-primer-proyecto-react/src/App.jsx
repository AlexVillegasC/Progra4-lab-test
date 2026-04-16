// ============================================================
// Paso 4 — App.jsx simplificado
//
// Con TanStack Router, el layout principal (navegación +
// contenido) vive dentro del rootRoute en routes.jsx.
// App.jsx ya no es el punto de entrada visual.
//
// Se conserva este archivo como referencia, pero ya no se
// importa en main.jsx. Todo el enrutamiento y layout se
// maneja desde routes.jsx → <RouterProvider>.
// ============================================================

import './App.css'

function App() {
  return (
    <section id="center">
      <h1>App.jsx — Este archivo ya no se usa directamente.</h1>
      <p>El router en <code>routes.jsx</code> controla qué se muestra.</p>
    </section>
  )
}

export default App
