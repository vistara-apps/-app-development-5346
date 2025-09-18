import React, { createContext, useContext, useState, ReactNode } from 'react'
import { User, Pet, AdopterProfile, Shelter, PetMatch } from '../types'
import { mockPets, mockShelters } from '../data/mockData'

interface AppContextType {
  currentUser: User | null
  setCurrentUser: (user: User | null) => void
  pets: Pet[]
  shelters: Shelter[]
  adopterProfile: AdopterProfile | null
  setAdopterProfile: (profile: AdopterProfile | null) => void
  matches: PetMatch[]
  addPet: (pet: Pet) => void
  updatePetStatus: (petId: string, status: Pet['status']) => void
  calculateMatchScore: (profile: AdopterProfile, pet: Pet) => number
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [pets, setPets] = useState<Pet[]>(mockPets)
  const [adopterProfile, setAdopterProfile] = useState<AdopterProfile | null>(null)
  const [matches, setMatches] = useState<PetMatch[]>([])

  const addPet = (pet: Pet) => {
    setPets(prev => [...prev, pet])
  }

  const updatePetStatus = (petId: string, status: Pet['status']) => {
    setPets(prev => prev.map(pet => 
      pet.petId === petId ? { ...pet, status } : pet
    ))
  }

  const calculateMatchScore = (profile: AdopterProfile, pet: Pet): number => {
    let score = 0
    let factors = 0

    // Activity level compatibility
    const activityDiff = Math.abs(profile.lifestyle.activityLevel - pet.temperament.energy)
    score += (5 - activityDiff) * 20
    factors++

    // Space needs
    if (profile.lifestyle.hasYard && pet.temperament.needsSpace > 3) {
      score += 20
    } else if (!profile.lifestyle.hasYard && pet.temperament.needsSpace <= 2) {
      score += 20
    } else {
      score += 10
    }
    factors++

    // Experience level matching
    if (profile.experienceLevel === 'first-time' && pet.temperament.trainability >= 4) {
      score += 20
    } else if (profile.experienceLevel === 'very-experienced') {
      score += 15
    } else {
      score += 10
    }
    factors++

    // Species preference
    if (profile.preferences.preferredSpecies.includes(pet.species)) {
      score += 20
    }
    factors++

    // Household compatibility
    if (profile.householdComposition.children > 0 && pet.temperament.sociability >= 4) {
      score += 15
    } else if (profile.householdComposition.children === 0) {
      score += 10
    }
    factors++

    return Math.min(100, Math.round(score / factors))
  }

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      pets,
      shelters: mockShelters,
      adopterProfile,
      setAdopterProfile,
      matches,
      addPet,
      updatePetStatus,
      calculateMatchScore
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}