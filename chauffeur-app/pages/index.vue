<template>
  <div>
    <HeroSection />
    <ServicesOverview :services="services" />
    <FleetPreview :vehicles="fleet" />
    <TestimonialsSection :testimonials="testimonials" />
    <CtaSection />
    <FaqSection :faqs="faqs" />
  </div>
</template>

<script setup lang="ts">
import { useChauffeurContent } from '~/composables/useChauffeurContent'

const { getServices, getFleet, getTestimonials, getFaqs } = useChauffeurContent()

const services = getServices()
const fleet = getFleet()
const testimonials = getTestimonials()
const faqs = getFaqs().slice(0, 6)

useSeoMeta({
  title: 'Élite Chauffeurs – Luxury Private Chauffeur Service Netherlands',
  description:
    'Premium private chauffeur service in the Netherlands. Arrive in style with our fleet of luxury vehicles and experienced bilingual chauffeurs. Airport transfers, full-day hire & bespoke tours.',
  ogTitle: 'Élite Chauffeurs – Luxury Private Chauffeur Service Netherlands',
  ogDescription:
    'The Netherlands\' premier private chauffeur service. Seamless airport transfers, full-day hire, and bespoke tours in the world\'s finest vehicles.',
})
</script>
