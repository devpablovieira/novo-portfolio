
import './App.css'
import { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { About } from './components/About'

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    if (theme == 'dark'){
      document.documentElement.classList.add('dark')
    }
    else {
      document.documentElement.classList.remove('dark')
    }

    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark': 'light')
  }

  return (
    <div id="app" className="min-h-screen font-primary bg-main text-content transition-colors duration-100">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero/>
        <Projects/>
        <About/>
        <Skills/>
        <Contact/>
        <Footer/>
      </main>

    </div>
  )
}
export default App
