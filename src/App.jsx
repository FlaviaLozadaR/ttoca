import { useEffect, useState } from 'react'
import './App.css'
import useActiveSection from './hooks/useActiveSection'
import { prefersReducedMotion } from './utils/motion'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

const SECTIONS = ['home', 'about', 'projects', 'contact']

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [logoAnimating, setLogoAnimating] = useState(false)
  const activeSection = useActiveSection(SECTIONS)

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const handleLogoClick = () => {
    setLogoAnimating(true)
    setTimeout(() => setLogoAnimating(false), 900)
    document.getElementById('home')?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  if (isLoading) return <LoadingScreen />

  return (
    <div className="min-h-screen bg-cream text-gray-900 antialiased">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 animate-float rounded-full bg-gold-500/10 opacity-30 blur-3xl" />
        <div className="animate-floatx absolute -right-40 top-60 h-96 w-96 rounded-full bg-gold-500/5 opacity-30 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-72 w-72 animate-float rounded-full bg-gold-500/10 opacity-20 blur-3xl" />
      </div>

      <Navbar
        activeSection={activeSection}
        logoAnimating={logoAnimating}
        onLogoClick={handleLogoClick}
      />
      <Hero onLogoClick={handleLogoClick} />
      <About />
      <Projects />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
