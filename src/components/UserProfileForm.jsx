import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function UserProfileForm({ variant = 'create', onComplete }) {
  const { setAdopterProfile, adopterProfile } = useApp()
  const [formData, setFormData] = useState(adopterProfile || {
    experienceLevel: '',
    lifestyle: {
      activityLevel: '',
      livingSpace: '',
      workSchedule: ''
    },
    householdComposition: {
      hasChildren: false,
      hasOtherPets: false,
      householdSize: 1
    },
    preferences: {
      speciesPreference: '',
      agePreference: '',
      sizePreference: ''
    }
  })
  
  const handleInputChange = (section, field, value) => {
    if (section) {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setAdopterProfile(formData)
    onComplete?.()
  }
  
  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-8">
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">
          {variant === 'create' ? 'Create Your Profile' : 'Edit Your Profile'}
        </h2>
        
        {/* Experience Level */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Experience with pets
          </label>
          <select
            value={formData.experienceLevel}
            onChange={(e) => handleInputChange(null, 'experienceLevel', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Select your experience level</option>
            <option value="beginner">First-time owner</option>
            <option value="intermediate">Some experience</option>
            <option value="experienced">Very experienced</option>
          </select>
        </div>
        
        {/* Lifestyle */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-text-primary mb-4">Lifestyle</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Activity Level
              </label>
              <select
                value={formData.lifestyle.activityLevel}
                onChange={(e) => handleInputChange('lifestyle', 'activityLevel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select activity level</option>
                <option value="low">Low - Prefer quiet activities</option>
                <option value="moderate">Moderate - Regular walks/play</option>
                <option value="high">High - Daily exercise/outdoor activities</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Living Space
              </label>
              <select
                value={formData.lifestyle.livingSpace}
                onChange={(e) => handleInputChange('lifestyle', 'livingSpace', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select living space</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="farm">Farm/Large property</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Work Schedule
              </label>
              <select
                value={formData.lifestyle.workSchedule}
                onChange={(e) => handleInputChange('lifestyle', 'workSchedule', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select work schedule</option>
                <option value="home">Work from home</option>
                <option value="part-time">Part-time (less than 6 hours away)</option>
                <option value="full-time">Full-time (8+ hours away)</option>
                <option value="retired">Retired</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Household Composition */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-text-primary mb-4">Household</h3>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="hasChildren"
                checked={formData.householdComposition.hasChildren}
                onChange={(e) => handleInputChange('householdComposition', 'hasChildren', e.target.checked)}
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label htmlFor="hasChildren" className="ml-2 text-sm text-text-primary">
                I have children in my household
              </label>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="hasOtherPets"
                checked={formData.householdComposition.hasOtherPets}
                onChange={(e) => handleInputChange('householdComposition', 'hasOtherPets', e.target.checked)}
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label htmlFor="hasOtherPets" className="ml-2 text-sm text-text-primary">
                I have other pets
              </label>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Household Size
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={formData.householdComposition.householdSize}
                onChange={(e) => handleInputChange('householdComposition', 'householdSize', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
          </div>
        </div>
        
        {/* Preferences */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-text-primary mb-4">Preferences</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Species
              </label>
              <select
                value={formData.preferences.speciesPreference}
                onChange={(e) => handleInputChange('preferences', 'speciesPreference', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">No preference</option>
                <option value="dog">Dogs</option>
                <option value="cat">Cats</option>
                <option value="both">Both</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Age
              </label>
              <select
                value={formData.preferences.agePreference}
                onChange={(e) => handleInputChange('preferences', 'agePreference', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">No preference</option>
                <option value="young">Young (0-2 years)</option>
                <option value="adult">Adult (3-6 years)</option>
                <option value="senior">Senior (7+ years)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Size
              </label>
              <select
                value={formData.preferences.sizePreference}
                onChange={(e) => handleInputChange('preferences', 'sizePreference', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">No preference</option>
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-primary text-white py-3 px-4 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
        >
          {variant === 'create' ? 'Complete Profile' : 'Update Profile'}
        </button>
      </div>
    </form>
  )
}