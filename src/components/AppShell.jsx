import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Heart, Home, User, Settings, LogOut, Menu, X, BarChart3 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function AppShell({ children, variant = 'default' }) {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  const handleLogout = () => {
    logout()
    navigate('/')
  }
  
  const navigation = user ? [
    { name: 'Home', href: '/', icon: Home },
    ...(user.role === 'adopter' ? [
      { name: 'My Matches', href: '/adopter', icon: Heart },
    ] : []),
    ...(user.role === 'shelter_admin' ? [
      { name: 'Dashboard', href: '/shelter', icon: BarChart3 },
    ] : []),
    { name: 'Profile', href: '/profile-setup', icon: User },
  ] : []
  
  const isCollapsed = variant === 'sidebar-collapsed'
  
  return (
    <div className="flex h-screen bg-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setSidebarOpen(false)} />
        </div>
      )}
      
      {/* Sidebar */}
      {user && (
        <div className={`
          fixed inset-y-0 left-0 z-50 flex flex-col bg-surface shadow-card
          transform transition-transform duration-200 ease-in-out lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          ${isCollapsed ? 'w-16' : 'w-64'}
          lg:static lg:inset-0
        `}>
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            {!isCollapsed && (
              <Link to="/" className="flex items-center space-x-2">
                <Heart className="w-8 h-8 text-accent" />
                <span className="text-lg font-semibold text-primary">Pawsitive Match</span>
              </Link>
            )}
            {isCollapsed && (
              <Heart className="w-8 h-8 text-accent mx-auto" />
            )}
            <button
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${isActive 
                      ? 'bg-primary text-white' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                    }
                    ${isCollapsed ? 'justify-center' : 'space-x-3'}
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  {!isCollapsed && <span>{item.name}</span>}
                </Link>
              )
            })}
          </nav>
          
          {/* User menu */}
          <div className="border-t border-gray-200 p-4">
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} mb-2`}>
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {user.email.charAt(0).toUpperCase()}
                </span>
              </div>
              {!isCollapsed && (
                <div>
                  <p className="text-sm font-medium text-text-primary">{user.email}</p>
                  <p className="text-xs text-text-secondary capitalize">{user.role.replace('_', ' ')}</p>
                </div>
              )}
            </div>
            <button
              onClick={handleLogout}
              className={`
                flex items-center w-full px-3 py-2 text-sm font-medium text-text-secondary 
                hover:text-text-primary hover:bg-gray-100 rounded-md transition-colors
                ${isCollapsed ? 'justify-center' : 'space-x-3'}
              `}
            >
              <LogOut className="w-5 h-5" />
              {!isCollapsed && <span>Sign out</span>}
            </button>
          </div>
        </div>
      )}
      
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-surface shadow-sm border-b border-gray-200 lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-text-secondary hover:text-text-primary"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="w-6 h-6 text-accent" />
              <span className="font-semibold text-primary">Pawsitive Match</span>
            </Link>
            <div className="w-6" />
          </div>
        </header>
        
        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}