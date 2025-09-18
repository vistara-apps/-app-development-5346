import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdopterDashboard from './pages/AdopterDashboard'
import ShelterDashboard from './pages/ShelterDashboard'
import PetProfile from './pages/PetProfile'
import ProfileSetup from './pages/ProfileSetup'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<AppShell><HomePage /></AppShell>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile-setup" element={<AppShell><ProfileSetup /></AppShell>} />
          <Route path="/adopter" element={<AppShell><AdopterDashboard /></AppShell>} />
          <Route path="/shelter" element={<AppShell><ShelterDashboard /></AppShell>} />
          <Route path="/pet/:id" element={<AppShell><PetProfile /></AppShell>} />
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App