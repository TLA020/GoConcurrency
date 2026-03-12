<template>
  <div class="pt-20 min-h-screen bg-chauffeur-darkest">
    <!-- Page header -->
    <section class="py-16 bg-chauffeur-darker border-b border-chauffeur-border/30">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Reserve Your Chauffeur</p>
        <h1 class="section-title mb-4">Book a Private Chauffeur</h1>
        <div class="gold-line" />
      </div>
    </section>

    <!-- Booking form -->
    <section class="py-16">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Success screen -->
        <div v-if="bookingStore.isSubmitted" class="text-center py-16">
          <div class="w-20 h-20 rounded-full bg-chauffeur-gold-muted border border-chauffeur-gold/40 flex items-center justify-center mx-auto mb-6">
            <span class="text-3xl text-chauffeur-gold">✓</span>
          </div>
          <h2 class="font-serif text-3xl text-white mb-4">Booking Request Received</h2>
          <p class="text-chauffeur-text-muted mb-2">
            Reference: <span class="text-chauffeur-gold font-semibold">{{ bookingStore.bookingReference }}</span>
          </p>
          <p class="text-chauffeur-text-muted mb-8 max-w-md mx-auto leading-relaxed">
            Our team will confirm your reservation within 2 hours by email and phone. For immediate assistance, please call us.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/" class="btn-gold">Return to Homepage</NuxtLink>
            <a href="tel:+31202345678" class="btn-gold-outline">Call +31 20 234 5678</a>
          </div>
        </div>

        <!-- Multi-step form -->
        <template v-else>
          <BookingProgress :current-step="bookingStore.currentStep" />

          <!-- Step 1: Trip Details -->
          <div v-if="bookingStore.currentStep === 1" class="space-y-6">
            <h2 class="font-serif text-2xl text-white mb-6">Trip Details</h2>

            <!-- Trip Type -->
            <div>
              <label class="label-luxury">Service Type *</label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  v-for="type in tripTypes"
                  :key="type.value"
                  class="flex items-center gap-3 p-4 border text-left transition-all duration-200"
                  :class="bookingStore.formData.tripType === type.value
                    ? 'border-chauffeur-gold bg-chauffeur-gold-muted text-white'
                    : 'border-chauffeur-border text-chauffeur-text-muted hover:border-chauffeur-gold/50'"
                  @click="bookingStore.updateField('tripType', type.value as any)"
                >
                  <span class="text-xl">{{ type.icon }}</span>
                  <div>
                    <div class="text-sm font-semibold">{{ type.label }}</div>
                    <div class="text-xs opacity-70">{{ type.subLabel }}</div>
                  </div>
                </button>
              </div>
              <p v-if="errors.tripType" class="text-red-400 text-xs mt-1">{{ errors.tripType }}</p>
            </div>

            <!-- Pickup -->
            <div>
              <label for="pickup" class="label-luxury">Pickup Location *</label>
              <input
                id="pickup"
                type="text"
                class="input-luxury"
                placeholder="e.g. Amsterdam Schiphol Airport, Terminal 3"
                :value="bookingStore.formData.pickupLocation"
                @input="bookingStore.updateField('pickupLocation', ($event.target as HTMLInputElement).value)"
              >
              <p v-if="errors.pickupLocation" class="text-red-400 text-xs mt-1">{{ errors.pickupLocation }}</p>
            </div>

            <!-- Dropoff -->
            <div>
              <label for="dropoff" class="label-luxury">Destination *</label>
              <input
                id="dropoff"
                type="text"
                class="input-luxury"
                placeholder="e.g. Hotel De L'Europe, Nieuwe Doelenstraat 2-14, Amsterdam"
                :value="bookingStore.formData.dropoffLocation"
                @input="bookingStore.updateField('dropoffLocation', ($event.target as HTMLInputElement).value)"
              >
              <p v-if="errors.dropoffLocation" class="text-red-400 text-xs mt-1">{{ errors.dropoffLocation }}</p>
            </div>

            <!-- Date & Time -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label for="date" class="label-luxury">Date *</label>
                <input
                  id="date"
                  type="date"
                  class="input-luxury"
                  :min="minDate"
                  :value="bookingStore.formData.date"
                  @input="bookingStore.updateField('date', ($event.target as HTMLInputElement).value)"
                >
                <p v-if="errors.date" class="text-red-400 text-xs mt-1">{{ errors.date }}</p>
              </div>
              <div>
                <label for="time" class="label-luxury">Time *</label>
                <input
                  id="time"
                  type="time"
                  class="input-luxury"
                  :value="bookingStore.formData.time"
                  @input="bookingStore.updateField('time', ($event.target as HTMLInputElement).value)"
                >
                <p v-if="errors.time" class="text-red-400 text-xs mt-1">{{ errors.time }}</p>
              </div>
            </div>

            <!-- Passengers & Luggage -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label for="passengers" class="label-luxury">Passengers</label>
                <select
                  id="passengers"
                  class="input-luxury"
                  :value="bookingStore.formData.passengers"
                  @change="bookingStore.updateField('passengers', Number(($event.target as HTMLSelectElement).value))"
                >
                  <option v-for="n in 8" :key="n" :value="n">{{ n }} passenger{{ n > 1 ? 's' : '' }}</option>
                </select>
              </div>
              <div>
                <label for="luggage" class="label-luxury">Luggage Pieces</label>
                <select
                  id="luggage"
                  class="input-luxury"
                  :value="bookingStore.formData.luggage"
                  @change="bookingStore.updateField('luggage', Number(($event.target as HTMLSelectElement).value))"
                >
                  <option v-for="n in [0,1,2,3,4,5,6,7,8,9,10]" :key="n" :value="n">{{ n }} {{ n === 1 ? 'piece' : 'pieces' }}</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Step 2: Vehicle & Extras -->
          <div v-else-if="bookingStore.currentStep === 2" class="space-y-6">
            <h2 class="font-serif text-2xl text-white mb-6">Vehicle & Special Requests</h2>

            <!-- Vehicle preference -->
            <div>
              <label class="label-luxury">Vehicle Preference *</label>
              <div class="space-y-3">
                <button
                  v-for="vehicle in fleet"
                  :key="vehicle.id"
                  class="w-full flex items-center justify-between p-4 border text-left transition-all duration-200"
                  :class="bookingStore.formData.vehiclePreference === vehicle.id
                    ? 'border-chauffeur-gold bg-chauffeur-gold-muted'
                    : 'border-chauffeur-border hover:border-chauffeur-gold/50'"
                  @click="bookingStore.updateField('vehiclePreference', vehicle.id)"
                >
                  <div>
                    <div class="text-sm font-semibold text-white">{{ vehicle.name }}</div>
                    <div class="text-xs text-chauffeur-text-muted mt-0.5">{{ vehicle.class }} · {{ vehicle.capacity }} passengers</div>
                  </div>
                  <div
                    class="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    :class="bookingStore.formData.vehiclePreference === vehicle.id ? 'border-chauffeur-gold bg-chauffeur-gold' : 'border-chauffeur-border'"
                  >
                    <span v-if="bookingStore.formData.vehiclePreference === vehicle.id" class="text-chauffeur-darkest text-xs font-bold">✓</span>
                  </div>
                </button>
              </div>
              <p v-if="errors.vehiclePreference" class="text-red-400 text-xs mt-1">{{ errors.vehiclePreference }}</p>
            </div>

            <!-- Special requests -->
            <div>
              <label for="requests" class="label-luxury">Special Requests</label>
              <textarea
                id="requests"
                class="input-luxury resize-none"
                rows="4"
                placeholder="Child seats, specific route requests, champagne on arrival, dietary preferences for refreshments…"
                :value="bookingStore.formData.specialRequests"
                @input="bookingStore.updateField('specialRequests', ($event.target as HTMLTextAreaElement).value)"
              />
            </div>
          </div>

          <!-- Step 3: Personal Information -->
          <div v-else-if="bookingStore.currentStep === 3" class="space-y-6">
            <h2 class="font-serif text-2xl text-white mb-6">Your Information</h2>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label for="firstName" class="label-luxury">First Name *</label>
                <input
                  id="firstName"
                  type="text"
                  class="input-luxury"
                  placeholder="James"
                  :value="bookingStore.formData.firstName"
                  @input="bookingStore.updateField('firstName', ($event.target as HTMLInputElement).value)"
                >
                <p v-if="errors.firstName" class="text-red-400 text-xs mt-1">{{ errors.firstName }}</p>
              </div>
              <div>
                <label for="lastName" class="label-luxury">Last Name *</label>
                <input
                  id="lastName"
                  type="text"
                  class="input-luxury"
                  placeholder="Whitmore"
                  :value="bookingStore.formData.lastName"
                  @input="bookingStore.updateField('lastName', ($event.target as HTMLInputElement).value)"
                >
                <p v-if="errors.lastName" class="text-red-400 text-xs mt-1">{{ errors.lastName }}</p>
              </div>
            </div>

            <div>
              <label for="email" class="label-luxury">Email Address *</label>
              <input
                id="email"
                type="email"
                class="input-luxury"
                placeholder="james.whitmore@example.com"
                :value="bookingStore.formData.email"
                @input="bookingStore.updateField('email', ($event.target as HTMLInputElement).value)"
              >
              <p v-if="errors.email" class="text-red-400 text-xs mt-1">{{ errors.email }}</p>
            </div>

            <div>
              <label for="phone" class="label-luxury">Phone Number *</label>
              <input
                id="phone"
                type="tel"
                class="input-luxury"
                placeholder="+1 212 555 0100"
                :value="bookingStore.formData.phone"
                @input="bookingStore.updateField('phone', ($event.target as HTMLInputElement).value)"
              >
              <p v-if="errors.phone" class="text-red-400 text-xs mt-1">{{ errors.phone }}</p>
            </div>

            <p class="text-xs text-chauffeur-text-muted">
              Your information is held in strict confidence and used solely to manage your reservation. We will not share your details with third parties.
            </p>
          </div>

          <!-- Step 4: Confirmation summary -->
          <div v-else-if="bookingStore.currentStep === 4" class="space-y-6">
            <h2 class="font-serif text-2xl text-white mb-6">Confirm Your Reservation</h2>

            <div class="bg-chauffeur-dark border border-chauffeur-border divide-y divide-chauffeur-border/50">
              <!-- Service -->
              <div class="px-6 py-4 flex justify-between items-center">
                <span class="text-xs tracking-widest uppercase text-chauffeur-text-muted">Service</span>
                <span class="text-sm text-white font-medium">{{ tripTypeLabel }}</span>
              </div>
              <!-- Route -->
              <div class="px-6 py-4">
                <div class="text-xs tracking-widest uppercase text-chauffeur-text-muted mb-2">Route</div>
                <div class="text-sm text-white">{{ bookingStore.formData.pickupLocation }}</div>
                <div class="text-xs text-chauffeur-gold my-1">↓</div>
                <div class="text-sm text-white">{{ bookingStore.formData.dropoffLocation }}</div>
              </div>
              <!-- Date & Time -->
              <div class="px-6 py-4 flex justify-between items-center">
                <span class="text-xs tracking-widest uppercase text-chauffeur-text-muted">Date & Time</span>
                <span class="text-sm text-white">{{ formattedDate }} at {{ bookingStore.formData.time }}</span>
              </div>
              <!-- Passengers -->
              <div class="px-6 py-4 flex justify-between items-center">
                <span class="text-xs tracking-widest uppercase text-chauffeur-text-muted">Passengers</span>
                <span class="text-sm text-white">{{ bookingStore.formData.passengers }} · {{ bookingStore.formData.luggage }} bags</span>
              </div>
              <!-- Vehicle -->
              <div class="px-6 py-4 flex justify-between items-center">
                <span class="text-xs tracking-widest uppercase text-chauffeur-text-muted">Vehicle</span>
                <span class="text-sm text-white">{{ selectedVehicleName }}</span>
              </div>
              <!-- Guest -->
              <div class="px-6 py-4 flex justify-between items-center">
                <span class="text-xs tracking-widest uppercase text-chauffeur-text-muted">Guest</span>
                <span class="text-sm text-white">{{ bookingStore.formData.firstName }} {{ bookingStore.formData.lastName }}</span>
              </div>
              <!-- Contact -->
              <div class="px-6 py-4 flex justify-between items-center">
                <span class="text-xs tracking-widest uppercase text-chauffeur-text-muted">Contact</span>
                <span class="text-sm text-white">{{ bookingStore.formData.email }}</span>
              </div>
              <!-- Special requests -->
              <div v-if="bookingStore.formData.specialRequests" class="px-6 py-4">
                <div class="text-xs tracking-widest uppercase text-chauffeur-text-muted mb-2">Special Requests</div>
                <div class="text-sm text-chauffeur-text">{{ bookingStore.formData.specialRequests }}</div>
              </div>
              <!-- Price estimate -->
              <div class="px-6 py-4 bg-chauffeur-gold-muted">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-xs tracking-widest uppercase text-chauffeur-gold mb-0.5">Estimated Price</div>
                    <div class="text-xs text-chauffeur-text-muted">Final price confirmed on booking</div>
                  </div>
                  <div class="font-serif text-3xl text-chauffeur-gold">
                    €{{ bookingStore.priceEstimate.toLocaleString() }}
                  </div>
                </div>
              </div>
            </div>

            <p class="text-xs text-chauffeur-text-muted leading-relaxed">
              By submitting this request, you agree to our terms and conditions. A 20% deposit is required to confirm your booking. Our team will contact you within 2 hours to process payment.
            </p>
          </div>

          <!-- Navigation buttons -->
          <div class="flex items-center justify-between mt-8 pt-6 border-t border-chauffeur-border/30">
            <button
              v-if="bookingStore.currentStep > 1"
              class="btn-gold-outline text-xs px-6 py-2.5"
              @click="bookingStore.prevStep()"
            >
              ← Previous
            </button>
            <div v-else class="w-24" />

            <button
              v-if="bookingStore.currentStep < 4"
              class="btn-gold text-xs px-8 py-2.5"
              :disabled="!bookingStore.isStepValid(bookingStore.currentStep)"
              :class="!bookingStore.isStepValid(bookingStore.currentStep) ? 'opacity-50 cursor-not-allowed' : ''"
              @click="handleNext"
            >
              Continue →
            </button>
            <button
              v-else
              class="btn-gold text-xs px-8 py-2.5 min-w-[180px]"
              :disabled="bookingStore.isSubmitting"
              @click="handleSubmit"
            >
              <span v-if="bookingStore.isSubmitting">Submitting…</span>
              <span v-else>Submit Reservation</span>
            </button>
          </div>
        </template>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useBookingStore } from '~/stores/booking'
import { useChauffeurContent } from '~/composables/useChauffeurContent'

const bookingStore = useBookingStore()
const { getFleet, getVehicleById } = useChauffeurContent()
const fleet = getFleet()

const nuxtRoute = useRoute()

// Pre-select service from query param
onMounted(() => {
  const service = nuxtRoute.query.service as string
  if (service && !bookingStore.formData.tripType) {
    bookingStore.updateField('tripType', service as any)
  }
  const vehicle = nuxtRoute.query.vehicle as string
  if (vehicle && !bookingStore.formData.vehiclePreference) {
    bookingStore.updateField('vehiclePreference', vehicle)
    if (bookingStore.currentStep === 1) bookingStore.nextStep()
  }
})

const tripTypes = [
  { value: 'full-day-chauffeur', label: 'Full-Day Chauffeur', subLabel: 'From €750 · 8–12 hrs', icon: '🚗' },
  { value: 'airport-transfer', label: 'Airport Transfer', subLabel: 'From €120 · One way', icon: '✈️' },
  { value: 'bespoke-tours', label: 'Bespoke Tour', subLabel: 'From €650 · Flexible', icon: '🗺️' },
  { value: 'on-demand-waiting', label: 'On-Demand', subLabel: 'From €180 · 2hr min', icon: '⏱️' },
]

const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

const tripTypeLabel = computed(() =>
  tripTypes.find((t) => t.value === bookingStore.formData.tripType)?.label ?? bookingStore.formData.tripType
)

const selectedVehicleName = computed(() =>
  getVehicleById(bookingStore.formData.vehiclePreference)?.name ?? bookingStore.formData.vehiclePreference
)

const formattedDate = computed(() => {
  if (!bookingStore.formData.date) return ''
  return new Date(bookingStore.formData.date).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})

// Inline validation errors
const errors = reactive<Record<string, string>>({})

const validateStep = (step: number): boolean => {
  const newErrors: Record<string, string> = {}

  if (step === 1) {
    if (!bookingStore.formData.tripType) newErrors.tripType = 'Please select a service type.'
    if (!bookingStore.formData.pickupLocation.trim()) newErrors.pickupLocation = 'Pickup location is required.'
    if (!bookingStore.formData.dropoffLocation.trim()) newErrors.dropoffLocation = 'Destination is required.'
    if (!bookingStore.formData.date) newErrors.date = 'Please select a date.'
    if (!bookingStore.formData.time) newErrors.time = 'Please select a time.'
  }

  if (step === 2) {
    if (!bookingStore.formData.vehiclePreference) newErrors.vehiclePreference = 'Please select a vehicle.'
  }

  if (step === 3) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!bookingStore.formData.firstName.trim()) newErrors.firstName = 'First name is required.'
    if (!bookingStore.formData.lastName.trim()) newErrors.lastName = 'Last name is required.'
    if (!emailRegex.test(bookingStore.formData.email)) newErrors.email = 'Please enter a valid email address.'
    if (!bookingStore.formData.phone.trim()) newErrors.phone = 'Phone number is required.'
  }

  Object.assign(errors, newErrors)
  // Clear old errors not present in new validation
  for (const key of Object.keys(errors)) {
    if (!(key in newErrors)) delete errors[key]
  }

  return Object.keys(newErrors).length === 0
}

const handleNext = () => {
  if (validateStep(bookingStore.currentStep)) {
    bookingStore.nextStep()
  }
}

const handleSubmit = async () => {
  await bookingStore.submitBooking()
}

useSeoMeta({
  title: 'Book a Private Chauffeur – Élite Chauffeurs Netherlands',
  description:
    'Reserve your luxury private chauffeur in the Netherlands. Online booking for airport transfers, full-day hire, bespoke tours, and on-demand service.',
})
</script>
