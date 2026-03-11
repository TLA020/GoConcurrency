export interface Service {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  startingPrice: number
  currency: string
  duration: string
  inclusions: string[]
  highlights: string[]
  icon: string
}

export interface Vehicle {
  id: string
  name: string
  make: string
  model: string
  year: number
  class: string
  capacity: number
  luggage: number
  amenities: string[]
  imageAlt: string
  category: 'sedan' | 'van' | 'limousine' | 'suv'
}

export interface Chauffeur {
  id: string
  name: string
  languages: string[]
  experience: number
  specialties: string[]
  certifications: string[]
  bio: string
}

export interface Testimonial {
  id: string
  name: string
  country: string
  rating: number
  text: string
  date: string
  service: string
  hasPhoto: boolean
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: 'booking' | 'services' | 'vehicles'
}

export interface Route {
  id: string
  slug: string
  title: string
  description: string
  from: string
  to: string
  duration: string
  highlights: string[]
  price: number
}

export interface BookingForm {
  // Step 1 – Trip details
  tripType: 'full-day-chauffeur' | 'airport-transfer' | 'bespoke-tours' | 'on-demand-waiting' | ''
  pickupLocation: string
  dropoffLocation: string
  date: string
  time: string
  passengers: number
  luggage: number
  // Step 2 – Vehicle & extras
  vehiclePreference: string
  specialRequests: string
  // Step 3 – Personal info
  firstName: string
  lastName: string
  email: string
  phone: string
  // Meta
  currency: 'EUR'
}

export interface BookingState {
  currentStep: 1 | 2 | 3 | 4
  formData: BookingForm
  isSubmitting: boolean
  isSubmitted: boolean
  bookingReference: string
}
