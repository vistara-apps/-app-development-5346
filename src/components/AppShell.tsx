import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, User, Home } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

interface AppShellProps {
  children: React.ReactNode
}

export default function AppShell({ children }: AppShellProps) {
  const { currentUser, setCurrentUser } = useAppContext()
  const location = useLocation()

  const handleLogout = () => {
    setCurrentUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-text-primary">Pawsitive Match</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              {currentUser ? (
                <>
                  {currentUser.role === 'adopter' && (
                    <Link 
                      to="/adopter/discover" 
                      className="text-text-secondary hover:text-text-primary transition-colors"
                    >
                      Find Pets
                    </Link>
                  )}
                  {currentUser.role === 'shelter_admin' && (
                    <>
                      <Link 
                        to="/shelter/dashboard" 
                        className="text-text-secondary hover:text-text-primary transition-colors"
                      >
                        Dashboard
                      </Link>
                      <Link 
                        to="/shelter/pets/new" 
                        className="text-text-secondary hover:text-text-primary transition-colors"
                      >
                        Add Pet
                      </Link>
                    </>
                  )}
                  <button
                    onClick={handleLogout}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/adopter/onboarding" className="btn-secondary">
                    Find a Pet
                  </Link>
                  <Link to="/shelter/onboarding" className="btn-primary">
                    Shelter Login
                  </Link>
                </div>
              )}
            </nav>

            <button className="md:hidden">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-text-secondary">
            <p>© 2024 Pawsitive Match. Connecting pets with their perfect families.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}