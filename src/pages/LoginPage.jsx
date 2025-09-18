import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Mock login - in real app, this would validate credentials
    const userData = {
      userId: Date.now().toString(),
      email: formData.email,
      role: formData.email.includes('shelter') ? 'shelter_admin' : 'adopter'
    }
    
    login(userData)
    
    // Redirect based on role
    if (userData.role === 'shelter_admin') {
      navigate('/shelter')
    } else {
      navigate('/profile-setup')
    }
  }
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link to="/" className="flex items-center justify-center space-x-2 mb-6">
            <Heart className="w-8 h-8 text-accent" />
            <span className="text-2xl font-bold text-primary">Pawsitive Match</span>
          </Link>
          <h2 className="text-3xl font-semibold text-text-primary mb-2">
            Welcome back
          </h2>
          <p className="text-text-secondary">
            Sign in to your account to continue
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-text-secondary">
                Remember me
              </label>
            </div>
            <Link to="#" className="text-sm text-primary hover:text-blue-700">
              Forgot your password?
            </Link>
          </div>
          
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
          >
            Sign in
          </button>
          
          <div className="text-center">
            <span className="text-text-secondary">Don't have an account? </span>
            <Link to="/register" className="text-primary hover:text-blue-700 font-medium">
              Sign up
            </Link>
          </div>
          
          {/* Demo accounts */}
          <div className="mt-6 border-t pt-6">
            <p className="text-sm text-text-secondary text-center mb-3">Demo accounts:</p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setFormData({ email: 'adopter@demo.com', password: 'demo' })}
                className="w-full text-left px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <strong>Adopter:</strong> adopter@demo.com
              </button>
              <button
                type="button"
                onClick={() => setFormData({ email: 'shelter@demo.com', password: 'demo' })}
                className="w-full text-left px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <strong>Shelter:</strong> shelter@demo.com
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}