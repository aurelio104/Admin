import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Estilos globales y Tailwind
import App from './App.tsx' // Tu componente principal

// Renderizado del componente raíz
const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('No se encontró el elemento root en index.html')

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
