<template>
  <div class="pt-20 min-h-screen bg-chauffeur-darkest flex items-center justify-center">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <!-- Icon -->
      <div class="w-24 h-24 rounded-full bg-chauffeur-gold-muted border border-chauffeur-gold/40 flex items-center justify-center mx-auto mb-8">
        <span class="text-4xl text-chauffeur-gold">✓</span>
      </div>

      <!-- Decorative line -->
      <div class="flex items-center justify-center gap-4 mb-8">
        <div class="w-16 h-px bg-chauffeur-gold opacity-50" />
        <span class="text-chauffeur-gold text-lg">✦</span>
        <div class="w-16 h-px bg-chauffeur-gold opacity-50" />
      </div>

      <h1 class="font-serif text-3xl md:text-4xl text-white mb-4">
        Thank You, {{ guestName }}
      </h1>
      <p class="text-chauffeur-text-muted text-lg mb-6">Your reservation request has been received.</p>

      <!-- Reference -->
      <div class="inline-block bg-chauffeur-dark border border-chauffeur-gold/30 px-8 py-4 mb-8">
        <div class="text-xs tracking-[0.4em] text-chauffeur-text-muted uppercase mb-1">Booking Reference</div>
        <div class="font-serif text-2xl text-chauffeur-gold">{{ bookingStore.bookingReference || 'EC-PENDING' }}</div>
      </div>

      <!-- Next steps -->
      <div class="text-left bg-chauffeur-dark border border-chauffeur-border p-8 mb-8">
        <h2 class="font-serif text-xl text-white mb-6">What Happens Next</h2>
        <ol class="space-y-4">
          <li class="flex items-start gap-4">
            <span class="w-7 h-7 rounded-full bg-chauffeur-gold text-chauffeur-darkest text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
            <div>
              <div class="text-sm font-semibold text-white">Confirmation within 2 hours</div>
              <div class="text-sm text-chauffeur-text-muted mt-0.5">Our reservations team will review your request and contact you by email and phone to confirm availability.</div>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <span class="w-7 h-7 rounded-full bg-chauffeur-gold text-chauffeur-darkest text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
            <div>
              <div class="text-sm font-semibold text-white">Deposit payment</div>
              <div class="text-sm text-chauffeur-text-muted mt-0.5">A secure payment link for the 20% deposit will be sent to you. Your booking is held for 4 hours pending deposit.</div>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <span class="w-7 h-7 rounded-full bg-chauffeur-gold text-chauffeur-darkest text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
            <div>
              <div class="text-sm font-semibold text-white">Chauffeur assignment & briefing</div>
              <div class="text-sm text-chauffeur-text-muted mt-0.5">24 hours before your journey, you will receive your chauffeur's full profile, contact number, and vehicle details.</div>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <span class="w-7 h-7 rounded-full bg-chauffeur-gold text-chauffeur-darkest text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
            <div>
              <div class="text-sm font-semibold text-white">Enjoy your journey</div>
              <div class="text-sm text-chauffeur-text-muted mt-0.5">Sit back, relax, and experience the Netherlands in unparalleled luxury.</div>
            </div>
          </li>
        </ol>
      </div>

      <!-- Contact -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <a href="tel:+31202345678" class="btn-gold min-w-[200px]">Call +31 20 234 5678</a>
        <a href="mailto:reservations@elitechauffeurs.nl" class="btn-gold-outline min-w-[200px]">Email Us</a>
      </div>

      <NuxtLink to="/" class="text-chauffeur-gold text-sm tracking-widest uppercase font-semibold hover:text-chauffeur-gold-light transition-colors duration-300">
        ← Return to Homepage
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBookingStore } from '~/stores/booking'

const bookingStore = useBookingStore()

const guestName = computed(() =>
  bookingStore.formData.firstName ? `${bookingStore.formData.firstName}` : 'Valued Guest'
)

useSeoMeta({
  title: 'Booking Confirmed – Élite Chauffeurs Netherlands',
  description: 'Your luxury chauffeur reservation has been received. Our team will confirm within 2 hours.',
})
</script>
