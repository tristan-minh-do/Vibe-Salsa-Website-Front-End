import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './scss/theme.scss'
import { applyStoredTheme } from './hooks/useThemeEffects'
import App from './App.tsx'

applyStoredTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
