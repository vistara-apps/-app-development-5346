export interface User {
  userId: string
  email: string
  role: 'adopter' | 'shelter_admin'
  profileData?: any
}

export interface Pet {
  petId: string
  shelterId: string
  name: string
  species: string
  breed: string
  age: number
  temperament: {
    energy: number // 1-5
    sociability: number // 1-5
    trainability: number // 1-5
    needsSpace: number // 1-5
  }
  medicalHistory: string[]
  behavioralNotes: string
  status: 'available' | 'adopted' | 'returned'
  imageUrl: string
  description: string
}

export interface AdopterProfile {
  profileId: string
  userId: string
  lifestyle: {
    activityLevel: number // 1-5
    workSchedule: 'full-time' | 'part-time' | 'remote' | 'retired'
    housingType: 'apartment' | 'house' | 'condo'
    hasYard: boolean
  }
  experienceLevel: 'first-time' | 'some-experience' | 'very-experienced'
  householdComposition: {
    adults: number
    children: number
    otherPets: number
  }
  preferences: {
    preferredSpecies: string[]
    sizePreference: 'small' | 'medium' | 'large' | 'any'
    agePreference: 'puppy/kitten' | 'young' | 'adult' | 'senior' | 'any'
  }
}

export interface Shelter {
  shelterId: string
  name: string
  address: string
  contactInfo: {
    phone: string
    email: string
  }
  adminUserId: string
}

export interface PetMatch {
  matchId: string
  profileId: string
  petId: string
  matchScore: number // 1-100
  matchDate: string
  adoptionStatus: 'interested' | 'met' | 'adopted' | 'passed'
  returnReason?: string
}