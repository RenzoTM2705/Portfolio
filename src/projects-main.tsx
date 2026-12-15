import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './styles/index.css'
import { LanguageProvider } from './i18n/LanguageProvider'
import { ProjectsPage } from './pages/ProjectsPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider page="projects">
      <ProjectsPage />
    </LanguageProvider>
  </StrictMode>,
)
