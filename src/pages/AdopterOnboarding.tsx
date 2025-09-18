import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import UserProfileForm from '../components/UserProfileForm'
import { AdopterProfile } from '../types'

export default function AdopterOnboarding() {
  const { setCurrentUser, setAdopterProfile } = useAppContext()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setCurrentUser({
        userId: 'adopter_' + Date.now(),
        email,
        role: 'adopter'
      })
      setStep(2)
    }
  }

  const handleProfileSubmit = (profileData: Omit<AdopterProfile, 'profileId' | 'userId'>) => {
    const profile: AdopterProfile = {
      profileId: 'profile_' + Date.now(),
      userId: 'adopter_' + Date.now(),
      ...profileData
    }
    
    setAdopterProfile(profile)
    navigate('/adopter/discover')
  }

  if (step === 1) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-text-primary">Find Your Perfect Pet</h2>
            <p className="mt-2 text-text-secondary">
              Start your journey to finding a lifelong companion
            </p>
          </div>
          
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-primary">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field mt-1"
                placeholder="Enter your email"
              />
            </div>
            
            <button type="submit" className="w-full btn-primary">
              Continue to Profile
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Create Your Profile</h1>
        <p className="mt-2 text-text-secondary">
          Help us find the perfect pet match for your lifestyle
        </p>
      </div>

      <div className="card">
        <UserProfileForm
          variant="create"
          onSubmit={handleProfileSubmit}
        />
      </div>
    </div>
  )
}