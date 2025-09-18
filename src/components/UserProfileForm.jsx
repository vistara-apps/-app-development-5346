import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ArrowLeft, User, Home, Heart, PawPrint } from 'lucide-react'

function UserProfileForm() {
  const { actions, state } = useApp()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    lifestyle: {
      energyLevel: '',
      livingSpace: '',
      workSchedule: '',
      activityLevel: ''
    },
    experienceLevel: '',
    householdComposition: {
      hasKids: false,
      kidAges: [],
      hasPets: false,
      petTypes: [],
      adults: 1
    },
    preferences: {
      preferredSpecies: [],
      preferredSize: '',
      preferredAge: '',
      dealBreakers: []
    }
  })

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }))
  }

  const handleArrayToggle = (section, field, value) => {
    setFormData(prev => {
      const currentArray = prev[section][field] || []
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value]
      
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: newArray
        }
      }
    })
  }

  const handleComplete = () => {
    const profile = {
      profileId: Date.now().toString(),
      userId: state.user?.id || 'demo-user',
      ...formData
    }
    
    // Generate matches based on profile
    const matches = actions.generateMatches(profile)
    
    // Navigate to dashboard
    actions.setCurrentView('adopter-dashboard')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <User className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Tell us about your lifestyle</h2>
              <p className="text-text-secondary">This helps us find pets that match your energy and routine</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Energy Level</label>
                <select 
                  value={formData.lifestyle.energyLevel}
                  onChange={(e) => handleInputChange('lifestyle', 'energyLevel', e.target.value)}
                  className="input"
                >
                  <option value="">Select your energy level</option>
                  <option value="very-low">Very Low - I prefer quiet, calm activities</option>
                  <option value="low">Low - I enjoy gentle walks and relaxing</option>
                  <option value="medium">Medium - I like regular exercise and activities</option>
                  <option value="high">High - I'm very active and love outdoor adventures</option>
                  <option value="very-high">Very High - I'm extremely active and athletic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Living Space</label>
                <select 
                  value={formData.lifestyle.livingSpace}
                  onChange={(e) => handleInputChange('lifestyle', 'livingSpace', e.target.value)}
                  className="input"
                >
                  <option value="">Select your living situation</option>
                  <option value="apartment">Apartment</option>
                  <option value="house-small">Small House</option>
                  <option value="house-large">Large House</option>
                  <option value="house-yard">House with Yard</option>
                  <option value="farm">Farm/Rural Property</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Work Schedule</label>
                <select 
                  value={formData.lifestyle.workSchedule}
                  onChange={(e) => handleInputChange('lifestyle', 'workSchedule', e.target.value)}
                  className="input"
                >
                  <option value="">Select your schedule</option>
                  <option value="home">Work from home</option>
                  <option value="part-time">Part-time (under 6 hours)</option>
                  <option value="full-time">Full-time (6-8 hours)</option>
                  <option value="long-hours">Long hours (8+ hours)</option>
                  <option value="travel">Frequent travel</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Activity Level</label>
                <select 
                  value={formData.lifestyle.activityLevel}
                  onChange={(e) => handleInputChange('lifestyle', 'activityLevel', e.target.value)}
                  className="input"
                >
                  <option value="">How active are you?</option>
                  <option value="low">Low - I prefer indoor activities</option>
                  <option value="moderate">Moderate - Some outdoor activities</option>
                  <option value="high">High - Regular hiking, running, sports</option>
                  <option value="very-high">Very High - Daily intense activities</option>
                </select>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Home className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">About your household</h2>
              <p className="text-text-secondary">Help us find pets that will fit well with your family</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Pet Experience Level</label>
                <select 
                  value={formData.experienceLevel}
                  onChange={(e) => handleInputChange('', 'experienceLevel', e.target.value)}
                  className="input"
                >
                  <option value="">Select your experience</option>
                  <option value="beginner">Beginner - This will be my first pet</option>
                  <option value="some">Some - I've had pets before</option>
                  <option value="experienced">Experienced - I've had multiple pets</option>
                  <option value="expert">Expert - I've trained/worked with animals</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Household Members</label>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <input 
                      type="checkbox" 
                      id="hasKids"
                      checked={formData.householdComposition.hasKids}
                      onChange={(e) => handleInputChange('householdComposition', 'hasKids', e.target.checked)}
                      className="rounded border-gray-300 text-primary focus:ring-primary/20"
                    />
                    <label htmlFor="hasKids">I have children in my home</label>
                  </div>
                  
                  {formData.householdComposition.hasKids && (
                    <div className="ml-6">
                      <label className="block text-sm mb-2">Ages of children:</label>
                      <div className="flex flex-wrap gap-2">
                        {['0-2', '3-5', '6-10', '11-15', '16+'].map(age => (
                          <button
                            key={age}
                            type="button"
                            onClick={() => handleArrayToggle('householdComposition', 'kidAges', age)}
                            className={`px-3 py-1 rounded-full text-sm ${
                              formData.householdComposition.kidAges?.includes(age)
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {age}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-3">
                    <input 
                      type="checkbox" 
                      id="hasPets"
                      checked={formData.householdComposition.hasPets}
                      onChange={(e) => handleInputChange('householdComposition', 'hasPets', e.target.checked)}
                      className="rounded border-gray-300 text-primary focus:ring-primary/20"
                    />
                    <label htmlFor="hasPets">I have other pets</label>
                  </div>

                  {formData.householdComposition.hasPets && (
                    <div className="ml-6">
                      <label className="block text-sm mb-2">Types of pets:</label>
                      <div className="flex flex-wrap gap-2">
                        {['dogs', 'cats', 'birds', 'small-mammals', 'reptiles', 'fish'].map(type => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => handleArrayToggle('householdComposition', 'petTypes', type)}
                            className={`px-3 py-1 rounded-full text-sm capitalize ${
                              formData.householdComposition.petTypes?.includes(type)
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {type.replace('-', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Heart className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Your pet preferences</h2>
              <p className="text-text-secondary">Tell us what you're looking for in your perfect companion</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Preferred Species</label>
                <div className="flex flex-wrap gap-3">
                  {['dog', 'cat', 'rabbit', 'bird'].map(species => (
                    <button
                      key={species}
                      type="button"
                      onClick={() => handleArrayToggle('preferences', 'preferredSpecies', species)}
                      className={`px-4 py-2 rounded-lg text-sm capitalize border ${
                        formData.preferences.preferredSpecies?.includes(species)
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-primary'
                      }`}
                    >
                      {species}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Size</label>
                  <select 
                    value={formData.preferences.preferredSize}
                    onChange={(e) => handleInputChange('preferences', 'preferredSize', e.target.value)}
                    className="input"
                  >
                    <option value="">Any size</option>
                    <option value="small">Small (under 25 lbs)</option>
                    <option value="medium">Medium (25-60 lbs)</option>
                    <option value="large">Large (60-90 lbs)</option>
                    <option value="giant">Giant (over 90 lbs)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Age</label>
                  <select 
                    value={formData.preferences.preferredAge}
                    onChange={(e) => handleInputChange('preferences', 'preferredAge', e.target.value)}
                    className="input"
                  >
                    <option value="">Any age</option>
                    <option value="puppy-kitten">Puppy/Kitten (under 1 year)</option>
                    <option value="young">Young (1-3 years)</option>
                    <option value="adult">Adult (3-7 years)</option>
                    <option value="senior">Senior (7+ years)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Deal Breakers (select any that apply)</label>
                <div className="grid md:grid-cols-2 gap-2">
                  {[
                    'high-energy',
                    'requires-training',
                    'not-good-with-kids',
                    'not-good-with-pets',
                    'medical-needs',
                    'large-size',
                    'small-size',
                    'frequent-grooming'
                  ].map(dealBreaker => (
                    <label key={dealBreaker} className="flex items-center space-x-2">
                      <input 
                        type="checkbox"
                        checked={formData.preferences.dealBreakers?.includes(dealBreaker)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleArrayToggle('preferences', 'dealBreakers', dealBreaker)
                          } else {
                            handleInputChange('preferences', 'dealBreakers', 
                              formData.preferences.dealBreakers?.filter(item => item !== dealBreaker) || []
                            )
                          }
                        }}
                        className="rounded border-gray-300 text-primary focus:ring-primary/20"
                      />
                      <span className="text-sm capitalize">{dealBreaker.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-2xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button 
            onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : actions.setCurrentView('landing')}
            className="flex items-center text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-xl font-semibold">Create Your Adopter Profile</h1>
            <p className="text-sm text-text-secondary">Step {currentStep} of 3</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((step) => (
              <div 
                key={step}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Content */}
        <div className="card mb-8">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button 
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="btn-primary bg-gray-300 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {currentStep < 3 ? (
            <button 
              onClick={() => setCurrentStep(currentStep + 1)}
              className="btn-primary"
            >
              Next
            </button>
          ) : (
            <button 
              onClick={handleComplete}
              className="btn-primary"
            >
              Find My Matches
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserProfileForm