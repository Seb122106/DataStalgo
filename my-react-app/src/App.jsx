import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './components/header'
import CatalogueScreen from './screens/CatalogueScreen'
import LandingScreen from './screens/LandingScreen'
import PackagesScreen from './screens/PackagesScreen'
import ReviewsScreen from './screens/ReviewsScreen'
import VisitScreen from './screens/VisitScreen'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    let sectionId = 'home'

    if (path === '/visit') {
      sectionId = 'visit'
    } else if (path === '/catalogue') {
      sectionId = 'catalogue'
    } else if (path === '/reviews') {
      sectionId = 'reviews'
    }

    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }, [pathname])

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 d-flex flex-column">
        <LandingScreen />
        <VisitScreen />
        <CatalogueScreen />
        <PackagesScreen />
        <ReviewsScreen />
      </main>
    </div>
  )
}

export default App
