import React, { useState } from 'react'
import { AdopterProfile } from '../types'

interface UserProfileFormProps {
  variant: 'create' | 'edit'
  initialData?: Partial<AdopterProfile>
  onSubmit: (profile: Omit<AdopterProfile, 'profileId' | 'userId'>) => void
}

export default function UserProfileForm({ variant, initialData, onSubmit }: UserProfileFormProps) {
  const [formData, setFormData] = useState({
    lifestyle: {
      activityLevel: initialData?.lifestyle?.activityLevel || 3,
      workSchedule: initialData?.lifestyle?.workSchedule || 'full-time',
      housingType: initialData?.lifestyle?.housingType || 'apartment',
      hasYard: initialData?.lifestyle?.hasYard || false
    },
    experienceLevel: initialData?.experienceLevel || 'first-time',
    householdComposition: {
      adults: initialData?.householdComposition?.adults || 1,
      children: initialData?.householdComposition?.children || 0,
      otherPets: initialData?.householdComposition?.otherPets || 0
    },
    preferences: {
      preferredSpecies: initialData?.preferences?.preferredSpecies || [],
      sizePreference: initialData?.preferences?.sizePreference || 'any',
      agePreference: initialData?.preferences?.agePreference || 'any'
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleSpeciesChange = (species: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        preferredSpecies: checked 
          ? [...prev.preferences.preferredSpecies, species]
          : prev.preferences.preferredSpecies.filter(s => s !== species)
      }
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Lifestyle</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Activity Level (1 = Low, 5 = Very High)
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={formData.lifestyle.activityLevel}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                lifestyle: { ...prev.lifestyle, activityLevel: parseInt(e.target.value) }
              }))}
              className="w-full"
            />
            <div className="text-center text-sm text-text-secondary mt-1">
              {formData.lifestyle.activityLevel}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Work Schedule</label>
            <select
              value={formData.lifestyle.workSchedule}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                lifestyle: { ...prev.lifestyle, workSchedule: e.target.value as any }
              }))}
              className="input-field"
            >
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="remote">Remote</option>
              <option value="retired">Retired</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Housing Type</label>
            <select
              value={formData.lifestyle.housingType}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                lifestyle: { ...prev.lifestyle, housingType: e.target.value as any }
              }))}
              className="input-field"
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="condo">Condo</option>
            </select>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="hasYard"
              checked={formData.lifestyle.hasYard}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                lifestyle: { ...prev.lifestyle, hasYard: e.target.checked }
              }))}
              className="mr-2"
            />
            <label htmlFor="hasYard" className="text-sm font-medium">
              I have a yard or outdoor space
            </label>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Experience</h3>
        <select
          value={formData.experienceLevel}
          onChange={(e) => setFormData(prev => ({
            ...prev,
            experienceLevel: e.target.value as any
          }))}
          className="input-field"
        >
          <option value="first-time">First-time pet owner</option>
          <option value="some-experience">Some experience</option>
          <option value="very-experienced">Very experienced</option>
        </select>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Household</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Adults</label>
            <input
              type="number"
              min="1"
              value={formData.householdComposition.adults}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                householdComposition: { ...prev.householdComposition, adults: parseInt(e.target.value) }
              }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Children</label>
            <input
              type="number"
              min="0"
              value={formData.householdComposition.children}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                householdComposition: { ...prev.householdComposition, children: parseInt(e.target.value) }
              }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Other Pets</label>
            <input
              type="number"
              min="0"
              value={formData.householdComposition.otherPets}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                householdComposition: { ...prev.householdComposition, otherPets: parseInt(e.target.value) }
              }))}
              className="input-field"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Preferences</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Preferred Species</label>
            <div className="flex flex-wrap gap-4">
              {['Dog', 'Cat', 'Rabbit', 'Bird'].map(species => (
                <label key={species} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.preferences.preferredSpecies.includes(species)}
                    onChange={(e) => handleSpeciesChange(species, e.target.checked)}
                    className="mr-2"
                  />
                  {species}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Size Preference</label>
            <select
              value={formData.preferences.sizePreference}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                preferences: { ...prev.preferences, sizePreference: e.target.value as any }
              }))}
              className="input-field"
            >
              <option value="any">Any size</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Age Preference</label>
            <select
              value={formData.preferences.agePreference}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                preferences: { ...prev.preferences, agePreference: e.target.value as any }
              }))}
              className="input-field"
            >
              <option value="any">Any age</option>
              <option value="puppy/kitten">Puppy/Kitten</option>
              <option value="young">Young</option>
              <option value="adult">Adult</option>
              <option value="senior">Senior</option>
            </select>
          </div>
        </div>
      </div>

      <button type="submit" className="w-full btn-primary">
        {variant === 'create' ? 'Create Profile' : 'Update Profile'}
      </button>
    </form>
  )
}