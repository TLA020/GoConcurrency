<template>
  <div class="pt-20 min-h-screen bg-chauffeur-darkest">
    <!-- Hero -->
    <section class="py-24 bg-chauffeur-darker border-b border-chauffeur-border/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Travel in Style</p>
        <h1 class="section-title mb-4">Our Distinguished Fleet</h1>
        <div class="gold-line" />
        <p class="text-chauffeur-text-muted mt-6 max-w-2xl mx-auto leading-relaxed text-lg">
          Each vehicle is maintained to manufacturer-perfect condition and equipped with premium amenities for your complete comfort.
        </p>
      </div>
    </section>

    <!-- Fleet grid -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Sedan class -->
        <div class="mb-16">
          <h2 class="font-serif text-2xl text-chauffeur-gold mb-2">Executive & Luxury Sedans</h2>
          <div class="w-12 h-0.5 bg-chauffeur-gold mb-8" />
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <VehicleCard
              v-for="vehicle in sedans"
              :key="vehicle.id"
              :vehicle="vehicle"
            />
          </div>
        </div>

        <!-- Van class -->
        <div class="mb-16">
          <h2 class="font-serif text-2xl text-chauffeur-gold mb-2">Luxury People Carriers</h2>
          <div class="w-12 h-0.5 bg-chauffeur-gold mb-8" />
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <VehicleCard
              v-for="vehicle in vans"
              :key="vehicle.id"
              :vehicle="vehicle"
            />
          </div>
        </div>

        <!-- Limousine class -->
        <div>
          <h2 class="font-serif text-2xl text-chauffeur-gold mb-2">Ultra-Premium Limousines</h2>
          <div class="w-12 h-0.5 bg-chauffeur-gold mb-8" />
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <VehicleCard
              v-for="vehicle in limousines"
              :key="vehicle.id"
              :vehicle="vehicle"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Chauffeurs section -->
    <section class="py-24 bg-chauffeur-darker border-t border-chauffeur-border/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Our Team</p>
          <h2 class="section-title mb-4">Meet Your Chauffeurs</h2>
          <div class="gold-line" />
          <p class="text-chauffeur-text-muted mt-6 max-w-2xl mx-auto leading-relaxed">
            Our chauffeurs are more than drivers — they are knowledgeable guides, trusted companions, and consummate professionals.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChauffeurCard
            v-for="chauffeur in chauffeurs"
            :key="chauffeur.id"
            :chauffeur="chauffeur"
          />
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<script setup lang="ts">
import { useChauffeurContent } from '~/composables/useChauffeurContent'

const { getFleet, getChauffeurs } = useChauffeurContent()
const fleet = getFleet()
const chauffeurs = getChauffeurs()

const sedans = computed(() => fleet.filter((v) => v.category === 'sedan'))
const vans = computed(() => fleet.filter((v) => v.category === 'van'))
const limousines = computed(() => fleet.filter((v) => v.category === 'limousine'))

useSeoMeta({
  title: 'Our Luxury Fleet – Élite Chauffeurs Netherlands',
  description:
    'Browse our fleet of Mercedes-Benz S-Class, BMW 7 Series, Rolls-Royce Ghost, Bentley Flying Spur, and Mercedes V-Class luxury vehicles available in the Netherlands.',
})
</script>
