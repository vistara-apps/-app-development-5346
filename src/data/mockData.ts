import { Pet, Shelter } from '../types'

export const mockPets: Pet[] = [
  {
    petId: '1',
    shelterId: '1',
    name: 'Luna',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: 3,
    temperament: {
      energy: 4,
      sociability: 5,
      trainability: 5,
      needsSpace: 4
    },
    medicalHistory: ['Vaccinated', 'Spayed'],
    behavioralNotes: 'Friendly, loves children, house-trained',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
    description: 'Luna is a beautiful Golden Retriever who loves playing fetch and swimming. She\'s great with kids and other dogs.'
  },
  {
    petId: '2',
    shelterId: '1',
    name: 'Whiskers',
    species: 'Cat',
    breed: 'Domestic Shorthair',
    age: 2,
    temperament: {
      energy: 3,
      sociability: 3,
      trainability: 3,
      needsSpace: 2
    },
    medicalHistory: ['Vaccinated', 'Neutered'],
    behavioralNotes: 'Independent, enjoys quiet environments',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400',
    description: 'Whiskers is a calm, affectionate cat who enjoys lounging by windows and gentle pets.'
  },
  {
    petId: '3',
    shelterId: '1',
    name: 'Buddy',
    species: 'Dog',
    breed: 'Labrador Mix',
    age: 5,
    temperament: {
      energy: 3,
      sociability: 4,
      trainability: 4,
      needsSpace: 3
    },
    medicalHistory: ['Vaccinated', 'Neutered'],
    behavioralNotes: 'Calm, excellent with seniors, walks well on leash',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400',
    description: 'Buddy is a gentle, mature dog perfect for someone looking for a calm companion.'
  },
  {
    petId: '4',
    shelterId: '1',
    name: 'Ziggy',
    species: 'Dog',
    breed: 'Australian Shepherd',
    age: 1,
    temperament: {
      energy: 5,
      sociability: 4,
      trainability: 4,
      needsSpace: 5
    },
    medicalHistory: ['Vaccinated'],
    behavioralNotes: 'High energy, needs mental stimulation, loves agility',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=400',
    description: 'Ziggy is an energetic young dog who needs an active family and plenty of exercise.'
  },
  {
    petId: '5',
    shelterId: '1',
    name: 'Mittens',
    species: 'Cat',
    breed: 'Maine Coon',
    age: 4,
    temperament: {
      energy: 2,
      sociability: 4,
      trainability: 3,
      needsSpace: 2
    },
    medicalHistory: ['Vaccinated', 'Spayed'],
    behavioralNotes: 'Gentle giant, loves being brushed, good with children',
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400',
    description: 'Mittens is a large, fluffy cat with a gentle personality who loves attention.'
  }
]

export const mockShelters: Shelter[] = [
  {
    shelterId: '1',
    name: 'Happy Tails Animal Shelter',
    address: '123 Pet Street, Animal City, AC 12345',
    contactInfo: {
      phone: '(555) 123-4567',
      email: 'info@happytails.org'
    },
    adminUserId: 'shelter1'
  }
]