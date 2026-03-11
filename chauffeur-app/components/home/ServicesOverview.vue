<template>
  <section class="py-24 bg-chauffeur-darker">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center mb-16">
        <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">What We Offer</p>
        <h2 class="section-title mb-4">Our Premium Services</h2>
        <div class="gold-line" />
        <p class="text-chauffeur-text-muted mt-6 max-w-2xl mx-auto leading-relaxed">
          From seamless airport arrivals to full-day private touring, every service is delivered with the same uncompromising attention to detail.
        </p>
      </div>

      <!-- Services grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(service, index) in services"
          :key="service.id"
          class="luxury-card p-8 group cursor-pointer flex flex-col"
          :style="`animation-delay: ${index * 0.1}s`"
        >
          <!-- Icon -->
          <div class="text-4xl mb-4">{{ service.icon }}</div>

          <!-- Name -->
          <h3 class="font-serif text-xl text-white mb-3 group-hover:text-chauffeur-gold transition-colors duration-300">
            {{ service.name }}
          </h3>

          <!-- Description -->
          <p class="text-chauffeur-text-muted text-sm leading-relaxed mb-6 flex-grow">
            {{ service.description }}
          </p>

          <!-- Price -->
          <div class="border-t border-chauffeur-border/50 pt-4 mb-6">
            <div class="text-xs tracking-widest text-chauffeur-text-muted uppercase mb-1">Starting from</div>
            <div class="font-serif text-2xl text-chauffeur-gold">
              €{{ service.startingPrice.toLocaleString() }}
            </div>
            <div class="text-xs text-chauffeur-text-muted mt-0.5">{{ service.duration }}</div>
          </div>

          <!-- CTA -->
          <NuxtLink
            :to="`/booking?service=${service.slug}`"
            class="btn-gold-outline text-xs py-2.5 w-full text-center"
          >
            Book This Service
          </NuxtLink>
        </div>
      </div>

      <!-- View all link -->
      <div class="text-center mt-12">
        <NuxtLink to="/services" class="text-chauffeur-gold text-sm tracking-widest uppercase font-semibold hover:text-chauffeur-gold-light transition-colors duration-300 inline-flex items-center gap-2">
          View All Services
          <span class="text-lg leading-none">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Service } from '~/types'

const props = defineProps<{
  services: Service[]
}>()
</script>
