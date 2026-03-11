import { defineStore } from 'pinia'
import type { BookingForm } from '~/types'

const defaultForm = (): BookingForm => ({
  tripType: '',
  pickupLocation: '',
  dropoffLocation: '',
  date: '',
  time: '',
  passengers: 1,
  luggage: 0,
  vehiclePreference: '',
  specialRequests: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  currency: 'EUR',
})

function generateReference(): string {
  const prefix = 'EC'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `${prefix}-${timestamp}-${random}`
}

export const useBookingStore = defineStore('booking', {
  state: () => ({
    currentStep: 1 as 1 | 2 | 3 | 4,
    formData: defaultForm(),
    isSubmitting: false,
    isSubmitted: false,
    bookingReference: '',
  }),

  getters: {
    isStepValid: (state) => (step: number): boolean => {
      switch (step) {
        case 1:
          return (
            state.formData.tripType !== '' &&
            state.formData.pickupLocation.trim().length > 0 &&
            state.formData.dropoffLocation.trim().length > 0 &&
            state.formData.date !== '' &&
            state.formData.time !== ''
          )
        case 2:
          return state.formData.vehiclePreference !== ''
        case 3: {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          return (
            state.formData.firstName.trim().length > 0 &&
            state.formData.lastName.trim().length > 0 &&
            emailRegex.test(state.formData.email) &&
            state.formData.phone.trim().length > 0
          )
        }
        default:
          return true
      }
    },

    priceEstimate: (state): number => {
      const basePrices: Record<string, number> = {
        'full-day-chauffeur': 750,
        'airport-transfer': 120,
        'bespoke-tours': 650,
        'on-demand-waiting': 180,
      }
      const base = basePrices[state.formData.tripType] ?? 0
      const passengerSurcharge = state.formData.passengers > 3 ? 50 : 0
      return base + passengerSurcharge
    },
  },

  actions: {
    nextStep() {
      if (this.currentStep < 4) {
        this.currentStep = (this.currentStep + 1) as 1 | 2 | 3 | 4
      }
    },

    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep = (this.currentStep - 1) as 1 | 2 | 3 | 4
      }
    },

    updateField<K extends keyof BookingForm>(field: K, value: BookingForm[K]) {
      this.formData[field] = value
    },

    async submitBooking() {
      this.isSubmitting = true
      await new Promise((resolve) => setTimeout(resolve, 1200))
      this.bookingReference = generateReference()
      console.log('[Élite Chauffeurs] New Booking Submission:', {
        reference: this.bookingReference,
        ...this.formData,
        submittedAt: new Date().toISOString(),
      })
      this.isSubmitting = false
      this.isSubmitted = true
    },

    resetBooking() {
      this.currentStep = 1
      this.formData = defaultForm()
      this.isSubmitting = false
      this.isSubmitted = false
      this.bookingReference = ''
    },
  },
})
