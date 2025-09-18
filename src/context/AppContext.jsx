import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Mock data
const mockPets = [
  {
    petId: '1',
    shelterId: '1',
    name: 'Luna',
    species: 'dog',
    breed: 'Golden Retriever',
    age: 3,
    temperament: { friendly: 9, energetic: 7, trainable: 8, social: 9 },
    medicalHistory: { vaccinated: true, spayed: true, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, housebroken: true },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
    description: 'Luna is a friendly and energetic Golden Retriever who loves playing fetch and swimming.',
  },
  {
    petId: '2',
    shelterId: '1',
    name: 'Max',
    species: 'dog',
    breed: 'German Shepherd',
    age: 5,
    temperament: { friendly: 7, energetic: 6, trainable: 9, social: 6 },
    medicalHistory: { vaccinated: true, spayed: false, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: false, housebroken: true },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400&h=300&fit=crop',
    description: 'Max is a loyal and intelligent German Shepherd, perfect for an experienced dog owner.',
  },
  {
    petId: '3',
    shelterId: '1',
    name: 'Whiskers',
    species: 'cat',
    breed: 'Domestic Shorthair',
    age: 2,
    temperament: { friendly: 8, energetic: 5, trainable: 4, social: 7 },
    medicalHistory: { vaccinated: true, spayed: true, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, litterTrained: true },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop',
    description: 'Whiskers is a calm and affectionate cat who enjoys quiet companionship.',
  },
  {
    petId: '4',
    shelterId: '1',
    name: 'Bella',
    species: 'dog',
    breed: 'Mixed Breed',
    age: 1,
    temperament: { friendly: 9, energetic: 8, trainable: 6, social: 8 },
    medicalHistory: { vaccinated: true, spayed: false, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, housebroken: false },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop',
    description: 'Bella is a playful puppy with lots of energy and love to give.',
  },
  {
    petId: '5',
    shelterId: '1',
    name: 'Charlie',
    species: 'dog',
    breed: 'Labrador',
    age: 4,
    temperament: { friendly: 9, energetic: 7, trainable: 8, social: 9 },
    medicalHistory: { vaccinated: true, spayed: true, allergies: [] },
    behavioralNotes: { goodWithKids: true, goodWithPets: true, housebroken: true },
    status: 'available',
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=300&fit=crop',
    description: 'Charlie is a gentle and well-trained Labrador, perfect for families.',
  }
]

const initialState = {
  user: null,
  pets: mockPets,
  adopterProfile: null,
  matches: [],
  favorites: [],
  shelterData: {
    adoptionStats: {
      totalAdoptions: 127,
      successfulMatches: 95,
      returnRate: 8,
      avgMatchScore: 85
    },
    recentAdoptions: []
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload }
    case 'LOGOUT':
      return { ...state, user: null, adopterProfile: null }
    case 'SET_ADOPTER_PROFILE':
      return { ...state, adopterProfile: action.payload }
    case 'SET_MATCHES':
      return { ...state, matches: action.payload }
    case 'ADD_FAVORITE':
      return { 
        ...state, 
        favorites: [...state.favorites, action.payload] 
      }
    case 'REMOVE_FAVORITE':
      return { 
        ...state, 
        favorites: state.favorites.filter(id => id !== action.payload) 
      }
    case 'ADD_PET':
      return {
        ...state,
        pets: [...state.pets, action.payload]
      }
    case 'UPDATE_PET':
      return {
        ...state,
        pets: state.pets.map(pet => 
          pet.petId === action.payload.petId ? action.payload : pet
        )
      }
    default:
      return state
  }
}

// AI Matching Algorithm (simplified)
function calculateMatchScore(adopterProfile, pet) {
  if (!adopterProfile) return 0
  
  let score = 0
  const factors = []
  
  // Experience level matching
  if (adopterProfile.experienceLevel === 'beginner' && pet.temperament.trainable >= 7) {
    score += 20
    factors.push('Easy to train')
  }
  if (adopterProfile.experienceLevel === 'experienced' && pet.temperament.trainable < 7) {
    score += 15
    factors.push('Needs experienced owner')
  }
  
  // Energy level matching
  const adopterActivity = adopterProfile.lifestyle?.activityLevel || 'moderate'
  if (adopterActivity === 'high' && pet.temperament.energetic >= 7) {
    score += 25
    factors.push('High energy match')
  }
  if (adopterActivity === 'low' && pet.temperament.energetic <= 5) {
    score += 25
    factors.push('Calm companion')
  }
  if (adopterActivity === 'moderate') {
    score += 15
    factors.push('Balanced energy')
  }
  
  // Household composition
  if (adopterProfile.householdComposition?.hasChildren && pet.behavioralNotes.goodWithKids) {
    score += 20
    factors.push('Great with kids')
  }
  if (adopterProfile.householdComposition?.hasOtherPets && pet.behavioralNotes.goodWithPets) {
    score += 15
    factors.push('Pet-friendly')
  }
  
  // Living situation
  if (adopterProfile.lifestyle?.livingSpace === 'apartment' && pet.species === 'cat') {
    score += 10
    factors.push('Apartment suitable')
  }
  if (adopterProfile.lifestyle?.livingSpace === 'house' && pet.species === 'dog') {
    score += 10
    factors.push('House suitable')
  }
  
  // Age preferences
  if (adopterProfile.preferences?.agePreference === 'young' && pet.age <= 2) {
    score += 15
    factors.push('Young pet')
  }
  if (adopterProfile.preferences?.agePreference === 'adult' && pet.age > 2 && pet.age <= 6) {
    score += 15
    factors.push('Adult pet')
  }
  if (adopterProfile.preferences?.agePreference === 'senior' && pet.age > 6) {
    score += 15
    factors.push('Senior pet')
  }
  
  return Math.min(100, Math.max(0, score))
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  
  // Calculate matches when adopter profile changes
  useEffect(() => {
    if (state.adopterProfile && state.pets.length > 0) {
      const matches = state.pets
        .filter(pet => pet.status === 'available')
        .map(pet => ({
          ...pet,
          matchScore: calculateMatchScore(state.adopterProfile, pet)
        }))
        .sort((a, b) => b.matchScore - a.matchScore)
      
      dispatch({ type: 'SET_MATCHES', payload: matches })
    }
  }, [state.adopterProfile, state.pets])
  
  const login = (userData) => {
    dispatch({ type: 'LOGIN', payload: userData })
  }
  
  const logout = () => {
    dispatch({ type: 'LOGOUT' })
  }
  
  const setAdopterProfile = (profile) => {
    dispatch({ type: 'SET_ADOPTER_PROFILE', payload: profile })
  }
  
  const addFavorite = (petId) => {
    dispatch({ type: 'ADD_FAVORITE', payload: petId })
  }
  
  const removeFavorite = (petId) => {
    dispatch({ type: 'REMOVE_FAVORITE', payload: petId })
  }
  
  const addPet = (petData) => {
    const pet = {
      ...petData,
      petId: Date.now().toString(),
      status: 'available'
    }
    dispatch({ type: 'ADD_PET', payload: pet })
  }
  
  const updatePet = (petData) => {
    dispatch({ type: 'UPDATE_PET', payload: petData })
  }
  
  const value = {
    ...state,
    login,
    logout,
    setAdopterProfile,
    addFavorite,
    removeFavorite,
    addPet,
    updatePet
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
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}