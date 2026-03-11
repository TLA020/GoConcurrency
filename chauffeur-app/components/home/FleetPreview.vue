<template>
  <section class="py-24 bg-chauffeur-darkest">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center mb-16">
        <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Travel in Style</p>
        <h2 class="section-title mb-4">Our Distinguished Fleet</h2>
        <div class="gold-line" />
        <p class="text-chauffeur-text-muted mt-6 max-w-2xl mx-auto leading-relaxed">
          Every vehicle in our fleet is meticulously maintained and specified to the highest standard — because the journey is part of the experience.
        </p>
      </div>

      <!-- Vehicles grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <VehicleCard
          v-for="vehicle in featuredVehicles"
          :key="vehicle.id"
          :vehicle="vehicle"
        />
      </div>

      <div class="text-center mt-12">
        <NuxtLink to="/fleet" class="text-chauffeur-gold text-sm tracking-widest uppercase font-semibold hover:text-chauffeur-gold-light transition-colors duration-300 inline-flex items-center gap-2">
          View Full Fleet
          <span class="text-lg leading-none">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Vehicle } from '~/types'

const props = defineProps<{
  vehicles: Vehicle[]
}>()

const featuredVehicles = computed(() =>
  props.vehicles.filter((v) =>
    ['mercedes-s-class', 'rolls-royce-ghost', 'mercedes-v-class'].includes(v.id)
  )
)
</script>
