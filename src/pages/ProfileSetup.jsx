import React from 'react'
import { useNavigate } from 'react-router-dom'
import UserProfileForm from '../components/UserProfileForm'
import { useApp } from '../context/AppContext'

export default function ProfileSetup() {
  const { adopterProfile } = useApp()
  const navigate = useNavigate()
  
  const handleComplete = () => {
    navigate('/adopter')
  }
  
  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-text-primary mb-4">
            {adopterProfile ? 'Update Your Profile' : 'Set Up Your Profile'}
          </h1>
          <p className="text-lg text-text-secondary">
            Help us find the perfect pet match for you by telling us about your lifestyle and preferences.
          </p>
        </div>
        
        <UserProfileForm 
          variant={adopterProfile ? 'edit' : 'create'}
          onComplete={handleComplete}
        />
      </div>
    </div>
  )
}