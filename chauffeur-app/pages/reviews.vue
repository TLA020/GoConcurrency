<template>
  <div class="pt-20 min-h-screen bg-chauffeur-darkest">
    <!-- Hero -->
    <section class="py-24 bg-chauffeur-darker border-b border-chauffeur-border/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Guest Experiences</p>
          <h1 class="section-title mb-4">Guest Reviews</h1>
          <div class="gold-line" />
          <div class="flex items-center justify-center gap-4 mt-8">
            <div class="text-center">
              <div class="font-serif text-5xl text-chauffeur-gold">{{ averageRating.toFixed(1) }}</div>
              <div class="flex items-center justify-center gap-0.5 my-2">
                <span v-for="i in 5" :key="i" class="text-chauffeur-gold text-xl">★</span>
              </div>
              <div class="text-xs text-chauffeur-text-muted tracking-widest uppercase">
                Average Rating · {{ testimonials.length }} Reviews
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Filters -->
    <section class="border-b border-chauffeur-border/30 bg-chauffeur-dark sticky top-20 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-3 items-center">
        <span class="text-xs text-chauffeur-text-muted tracking-widest uppercase mr-2">Filter:</span>

        <button
          class="text-xs px-4 py-2 tracking-widest uppercase border transition-colors duration-200"
          :class="activeFilter === 'all' ? 'border-chauffeur-gold text-chauffeur-gold' : 'border-chauffeur-border text-chauffeur-text-muted hover:border-chauffeur-gold/50'"
          @click="activeFilter = 'all'"
        >
          All Reviews
        </button>
        <button
          v-for="service in uniqueServices"
          :key="service"
          class="text-xs px-4 py-2 tracking-widest uppercase border transition-colors duration-200"
          :class="activeFilter === service ? 'border-chauffeur-gold text-chauffeur-gold' : 'border-chauffeur-border text-chauffeur-text-muted hover:border-chauffeur-gold/50'"
          @click="activeFilter = service"
        >
          {{ service }}
        </button>
      </div>
    </section>

    <!-- Reviews grid -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TestimonialCard
            v-for="testimonial in filteredTestimonials"
            :key="testimonial.id"
            :testimonial="testimonial"
          />
        </div>

        <div v-if="filteredTestimonials.length === 0" class="text-center py-16">
          <p class="text-chauffeur-text-muted">No reviews found for this filter.</p>
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<script setup lang="ts">
import { useChauffeurContent } from '~/composables/useChauffeurContent'

const { getTestimonials, getAverageRating } = useChauffeurContent()
const testimonials = getTestimonials()
const averageRating = getAverageRating()

const activeFilter = ref('all')

const uniqueServices = computed(() => [...new Set(testimonials.map((t) => t.service))])

const filteredTestimonials = computed(() =>
  activeFilter.value === 'all'
    ? testimonials
    : testimonials.filter((t) => t.service === activeFilter.value)
)

useSeoMeta({
  title: 'Guest Reviews – Élite Chauffeurs Netherlands',
  description:
    'Read authentic reviews from our guests — 5-star experiences from travellers worldwide who have experienced the Netherlands with Élite Chauffeurs.',
})
</script>
