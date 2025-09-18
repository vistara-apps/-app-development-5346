import React from 'react'
import { useApp } from '../context/AppContext'
import LandingPage from './LandingPage'
import AdopterDashboard from './AdopterDashboard'
import ShelterDashboard from './ShelterDashboard'
import UserProfileForm from './UserProfileForm'

function AppShell() {
  const { state } = useApp()

  const renderCurrentView = () => {
    switch (state.currentView) {
      case 'landing':
        return <LandingPage />
      case 'adopter-dashboard':
        return <AdopterDashboard />
      case 'shelter-dashboard':
        return <ShelterDashboard />
      case 'profile-setup':
        return <UserProfileForm />
      default:
        return <LandingPage />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      {renderCurrentView()}
    </div>
  )
}

export default AppShell