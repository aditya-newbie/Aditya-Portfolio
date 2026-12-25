import { About } from './components/About'
import { Contact } from './components/Contact'
import { Exploring } from './components/Exploring'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

function App() {
  return (
    <div className="flex min-h-svh flex-col bg-canvas text-ink">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <Projects />
        <Skills />
        <Exploring />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
