import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Initial state
const initialState = {
  user: null,
  userRole: null, // 'adopter' | 'shelter_admin'
  pets: [],
  matches: [],
  shelters: [],
  currentView: 'landing', // 'landing' | 'adopter-dashboard' | 'shelter-dashboard' | 'profile-setup'
  loading: false,
  error: null
}

// Action types
const ActionTypes = {
  SET_USER: 'SET_USER',
  SET_PETS: 'SET_PETS',
  SET_MATCHES: 'SET_MATCHES',
  SET_CURRENT_VIEW: 'SET_CURRENT_VIEW',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  ADD_PET: 'ADD_PET',
  UPDATE_PET: 'UPDATE_PET',
  CLEAR_ERROR: 'CLEAR_ERROR'
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_USER:
      return {
        ...state,
        user: action.payload.user,
        userRole: action.payload.role,
        currentView: action.payload.role === 'adopter' ? 'adopter-dashboard' : 'shelter-dashboard'
      }
    case ActionTypes.SET_PETS:
      return { ...state, pets: action.payload }
    case ActionTypes.SET_MATCHES:
      return { ...state, matches: action.payload }
    case ActionTypes.SET_CURRENT_VIEW:
      return { ...state, currentView: action.payload }
    case ActionTypes.SET_LOADING:
      return { ...state, loading: action.payload }
    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload }
    case ActionTypes.ADD_PET:
      return { ...state, pets: [...state.pets, action.payload] }
    case ActionTypes.UPDATE_PET:
      return {
        ...state,
        pets: state.pets.map(pet => 
          pet.petId === action.payload.petId ? action.payload : pet
        )
      }
    case ActionTypes.CLEAR_ERROR:
      return { ...state, error: null }
    default:
      return state
  }
}

// Mock data
const mockPets = [
  {
    petId: '1',
    shelterId: 'shelter1',
    name: 'Luna',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: 3,
    temperament: { energy: 'high', sociability: 'friendly', trainability: 'high' },
    medicalHistory: { vaccinated: true, spayed: true, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, exerciseNeeds: 'high' },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop'
  },
  {
    petId: '2',
    shelterId: 'shelter1',
    name: 'Whiskers',
    species: 'Cat',
    breed: 'Maine Coon',
    age: 2,
    temperament: { energy: 'medium', sociability: 'selective', trainability: 'medium' },
    medicalHistory: { vaccinated: true, spayed: true, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: false, exerciseNeeds: 'low' },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop'
  },
  {
    petId: '3',
    shelterId: 'shelter1',
    name: 'Max',
    species: 'Dog',
    breed: 'Border Collie',
    age: 4,
    temperament: { energy: 'very-high', sociability: 'friendly', trainability: 'very-high' },
    medicalHistory: { vaccinated: true, neutered: true, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, exerciseNeeds: 'very-high' },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=300&h=300&fit=crop'
  },
  {
    petId: '4',
    shelterId: 'shelter1',
    name: 'Bella',
    species: 'Dog',
    breed: 'French Bulldog',
    age: 1,
    temperament: { energy: 'low', sociability: 'friendly', trainability: 'medium' },
    medicalHistory: { vaccinated: true, spayed: false, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, exerciseNeeds: 'low' },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop'
  },
  {
    petId: '5',
    shelterId: 'shelter1',
    name: 'Oliver',
    species: 'Cat',
    breed: 'British Shorthair',
    age: 5,
    temperament: { energy: 'low', sociability: 'calm', trainability: 'low' },
    medicalHistory: { vaccinated: true, neutered: true, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, exerciseNeeds: 'very-low' },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=300&h=300&fit=crop'
  }
]

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Initialize mock data
  useEffect(() => {
    dispatch({ type: ActionTypes.SET_PETS, payload: mockPets })
  }, [])

  // Actions
  const actions = {
    setUser: (user, role) => {
      dispatch({ type: ActionTypes.SET_USER, payload: { user, role } })
    },
    
    setCurrentView: (view) => {
      dispatch({ type: ActionTypes.SET_CURRENT_VIEW, payload: view })
    },
    
    addPet: (pet) => {
      const newPet = {
        ...pet,
        petId: Date.now().toString(),
        status: 'available'
      }
      dispatch({ type: ActionTypes.ADD_PET, payload: newPet })
    },
    
    updatePet: (pet) => {
      dispatch({ type: ActionTypes.UPDATE_PET, payload: pet })
    },
    
    calculateMatchScore: (adopterProfile, pet) => {
      // Simple matching algorithm based on compatibility factors
      let score = 0
      const factors = []
      
      // Energy level compatibility
      const energyMap = { 'very-low': 1, 'low': 2, 'medium': 3, 'high': 4, 'very-high': 5 }
      const adopterEnergy = energyMap[adopterProfile.lifestyle?.energyLevel] || 3
      const petEnergy = energyMap[pet.temperament?.energy] || 3
      
      const energyDiff = Math.abs(adopterEnergy - petEnergy)
      const energyScore = Math.max(0, 100 - (energyDiff * 20))
      score += energyScore * 0.3
      factors.push({ factor: 'Energy Level', score: energyScore })
      
      // Experience compatibility
      const experienceMap = { 'beginner': 1, 'some': 2, 'experienced': 3, 'expert': 4 }
      const adopterExp = experienceMap[adopterProfile.experienceLevel] || 2
      const requiredExp = pet.temperament?.trainability === 'high' ? 3 : 
                         pet.temperament?.trainability === 'very-high' ? 4 : 2
      
      const expScore = adopterExp >= requiredExp ? 100 : (adopterExp / requiredExp) * 100
      score += expScore * 0.25
      factors.push({ factor: 'Experience Match', score: expScore })
      
      // Household compatibility
      let householdScore = 100
      if (adopterProfile.householdComposition?.hasKids && !pet.behavioralNotes?.goodWithKids) {
        householdScore -= 50
      }
      if (adopterProfile.householdComposition?.hasPets && !pet.behavioralNotes?.goodWithPets) {
        householdScore -= 30
      }
      score += householdScore * 0.25
      factors.push({ factor: 'Household Fit', score: householdScore })
      
      // Species preference
      const speciesScore = adopterProfile.preferences?.preferredSpecies?.includes(pet.species.toLowerCase()) ? 100 : 70
      score += speciesScore * 0.2
      factors.push({ factor: 'Species Preference', score: speciesScore })
      
      return {
        overall: Math.round(score),
        factors: factors
      }
    },
    
    generateMatches: (adopterProfile) => {
      const matches = state.pets
        .filter(pet => pet.status === 'available')
        .map(pet => {
          const matchData = actions.calculateMatchScore(adopterProfile, pet)
          return {
            matchId: `${adopterProfile.profileId}-${pet.petId}`,
            profileId: adopterProfile.profileId,
            petId: pet.petId,
            pet: pet,
            matchScore: matchData.overall,
            matchFactors: matchData.factors,
            matchDate: new Date().toISOString(),
            adoptionStatus: 'potential'
          }
        })
        .sort((a, b) => b.matchScore - a.matchScore)
      
      dispatch({ type: ActionTypes.SET_MATCHES, payload: matches })
      return matches
    },
    
    setError: (error) => {
      dispatch({ type: ActionTypes.SET_ERROR, payload: error })
    },
    
    clearError: () => {
      dispatch({ type: ActionTypes.CLEAR_ERROR })
    }
  }

  const value = {
    state,
    actions
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}