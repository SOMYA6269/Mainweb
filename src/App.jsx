import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import Demo from './pages/Demo'
import FreeTrial from './pages/FreeTrial'
import UpcomingTools from './pages/UpcomingTools'
import SupportPages from './pages/SupportPages'
import CompanyPages from './pages/CompanyPages'
import LegalPages from './pages/LegalPages'
import SplashScreen from './components/SplashScreen'
import './App.css'

function AppContent() {
  const location = useLocation()
  const [showSplash, setShowSplash] = useState(false)

  useEffect(() => {
    // Show splash only on initial page load (when pathname is '/')
    // This prevents showing splash on route changes
    if (location.pathname === '/') {
      setShowSplash(true)
      
      // Hide splash after 2.5-3 seconds
      const timer = setTimeout(() => {
        setShowSplash(false)
      }, 2800)

      return () => clearTimeout(timer)
    } else {
      setShowSplash(false)
    }
  }, [location.pathname])

  return (
    <>
      {showSplash && <SplashScreen />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/upcoming-tools" element={<UpcomingTools />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/trial" element={<FreeTrial />} />
        <Route path="/support/:page" element={<SupportPages />} />
        <Route path="/company/:page" element={<CompanyPages />} />
        <Route path="/legal/:page" element={<LegalPages />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <div className="app">
      <AppContent />
    </div>
  )
}

export default App
