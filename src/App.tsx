import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import LandingPage from './pages/LandingPage'
import AdopterOnboarding from './pages/AdopterOnboarding'
import PetDiscovery from './pages/PetDiscovery'
import ShelterDashboard from './pages/ShelterDashboard'
import ShelterOnboarding from './pages/ShelterOnboarding'
import PetListing from './pages/PetListing'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/adopter/onboarding" element={<AdopterOnboarding />} />
          <Route path="/adopter/discover" element={<PetDiscovery />} />
          <Route path="/shelter/onboarding" element={<ShelterOnboarding />} />
          <Route path="/shelter/dashboard" element={<ShelterDashboard />} />
          <Route path="/shelter/pets/new" element={<PetListing />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App