<template>
  <div class="pt-20 min-h-screen bg-chauffeur-darkest">
    <!-- Hero -->
    <section class="py-24 bg-chauffeur-darker border-b border-chauffeur-border/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">What We Offer</p>
        <h1 class="section-title mb-4">Our Services</h1>
        <div class="gold-line" />
        <p class="text-chauffeur-text-muted mt-6 max-w-2xl mx-auto leading-relaxed text-lg">
          Four exceptional service tiers, each crafted to deliver an uncompromising luxury experience throughout the Netherlands.
        </p>
      </div>
    </section>

    <!-- Services grid -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ServiceCard
            v-for="service in services"
            :key="service.id"
            :service="service"
          />
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CtaSection />
  </div>
</template>

<script setup lang="ts">
import { useChauffeurContent } from '~/composables/useChauffeurContent'

const { getServices } = useChauffeurContent()
const services = getServices()

useSeoMeta({
  title: 'Our Services – Élite Chauffeurs Netherlands',
  description:
    'Full-day chauffeur hire, airport transfers, bespoke Netherlands tours, and on-demand waiting service. All delivered in world-class luxury vehicles.',
})
</script>
