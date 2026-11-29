import { useLanguage } from './i18n/LanguageContext'
import { FloatingNav } from './components/layout/FloatingNav'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/hero/Hero'
import { About } from './sections/about/About'
import { Projects } from './sections/projects/Projects'
import { Contact } from './sections/contact/Contact'

function App() {
  useLanguage()

  return (
    <>
      <FloatingNav />

      <main id="contenido">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
