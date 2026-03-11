<template>
  <section class="py-24 bg-chauffeur-darker">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center mb-16">
        <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Guest Experiences</p>
        <h2 class="section-title mb-4">What Our Guests Say</h2>
        <div class="gold-line" />
        <p class="text-chauffeur-text-muted mt-6 max-w-2xl mx-auto leading-relaxed">
          Travellers from around the world share their experiences with Élite Chauffeurs.
        </p>
      </div>

      <!-- Testimonials grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <TestimonialCard
          v-for="testimonial in featuredTestimonials"
          :key="testimonial.id"
          :testimonial="testimonial"
        />
      </div>

      <div class="text-center mt-12">
        <NuxtLink to="/reviews" class="text-chauffeur-gold text-sm tracking-widest uppercase font-semibold hover:text-chauffeur-gold-light transition-colors duration-300 inline-flex items-center gap-2">
          Read All Reviews
          <span class="text-lg leading-none">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Testimonial } from '~/types'

const props = defineProps<{
  testimonials: Testimonial[]
}>()

const featuredTestimonials = computed(() => props.testimonials.slice(0, 3))
</script>
