<template>
  <article class="luxury-card group overflow-hidden flex flex-col">
    <!-- Image placeholder -->
    <div
      class="relative h-56 bg-chauffeur-mid flex items-center justify-center overflow-hidden"
      style="background: linear-gradient(135deg, #1a1a1a 0%, #2a2507 50%, #1a1a0a 100%)"
    >
      <div class="text-center">
        <div class="text-6xl mb-2 opacity-60">🚗</div>
        <p class="text-xs text-chauffeur-text-muted tracking-widest uppercase px-4 text-center leading-relaxed">
          {{ vehicle.imageAlt }}
        </p>
      </div>
      <!-- Gold shimmer line -->
      <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-chauffeur-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>

    <!-- Content -->
    <div class="p-6 flex flex-col flex-grow">
      <!-- Category badge -->
      <div class="flex items-start justify-between mb-3">
        <span class="text-xs tracking-widest uppercase text-chauffeur-gold bg-chauffeur-gold-muted px-3 py-1 capitalize">
          {{ vehicle.class }}
        </span>
        <span class="text-xs text-chauffeur-text-muted">{{ vehicle.year }}</span>
      </div>

      <!-- Name -->
      <h3 class="font-serif text-xl text-white mb-1 group-hover:text-chauffeur-gold transition-colors duration-300">
        {{ vehicle.name }}
      </h3>
      <p class="text-sm text-chauffeur-text-muted mb-4">{{ vehicle.make }} · {{ vehicle.model }}</p>

      <!-- Specs -->
      <div class="grid grid-cols-2 gap-3 mb-5">
        <div class="bg-chauffeur-darker px-3 py-2 text-center">
          <div class="text-chauffeur-gold text-lg font-serif">{{ vehicle.capacity }}</div>
          <div class="text-xs text-chauffeur-text-muted tracking-wider uppercase">Passengers</div>
        </div>
        <div class="bg-chauffeur-darker px-3 py-2 text-center">
          <div class="text-chauffeur-gold text-lg font-serif">{{ vehicle.luggage }}</div>
          <div class="text-xs text-chauffeur-text-muted tracking-wider uppercase">Luggage</div>
        </div>
      </div>

      <!-- Amenities -->
      <div class="flex-grow mb-5">
        <h4 class="text-xs font-semibold tracking-[0.3em] uppercase text-chauffeur-gold mb-3">Amenities</h4>
        <ul class="space-y-1.5">
          <li
            v-for="amenity in vehicle.amenities.slice(0, 4)"
            :key="amenity"
            class="flex items-center gap-2 text-xs text-chauffeur-text-muted"
          >
            <span class="w-1 h-1 rounded-full bg-chauffeur-gold flex-shrink-0" />
            {{ amenity }}
          </li>
          <li v-if="vehicle.amenities.length > 4" class="text-xs text-chauffeur-text-muted pl-3">
            + {{ vehicle.amenities.length - 4 }} more amenities
          </li>
        </ul>
      </div>

      <!-- CTA -->
      <NuxtLink
        :to="`/booking?vehicle=${vehicle.id}`"
        class="btn-gold-outline text-xs py-2.5 w-full text-center"
      >
        Select This Vehicle
      </NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Vehicle } from '~/types'

defineProps<{
  vehicle: Vehicle
}>()
</script>
