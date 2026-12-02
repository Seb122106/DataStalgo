import { useEffect, useState } from 'react'
import Header from './components/header'
import LandingScreen from './screens/LandingScreen'
import VisitScreen from './screens/VisitScreen'

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  function scrollToSection(path) {
    const sectionId = path === '/visit' ? 'visit' : 'home'
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  function handleNavigate(path) {
    window.history.pushState({}, '', path)
    setCurrentPath(path)
    scrollToSection(path)
  }

  useEffect(() => {
    if (window.location.pathname === '/visit') {
      scrollToSection('/visit')
    }

    function onBackOrForward() {
      const path = window.location.pathname
      setCurrentPath(path)
      scrollToSection(path)
    }

    window.addEventListener('popstate', onBackOrForward)
    return () => window.removeEventListener('popstate', onBackOrForward)
  }, [])

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      <main className="flex-grow-1 d-flex flex-column">
        <LandingScreen />
        <VisitScreen />
      </main>
    </div>
  )
}

export default App
