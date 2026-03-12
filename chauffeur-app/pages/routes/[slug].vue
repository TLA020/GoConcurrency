<template>
  <div class="pt-20 min-h-screen bg-chauffeur-darkest">
    <template v-if="route">
      <!-- Hero -->
      <section class="py-24 bg-chauffeur-darker border-b border-chauffeur-border/30 relative overflow-hidden">
        <div class="absolute inset-0 opacity-10"
          style="background: radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.3) 0%, transparent 60%)" />
        <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <!-- Breadcrumb -->
          <nav class="flex items-center gap-2 text-xs text-chauffeur-text-muted mb-8">
            <NuxtLink to="/" class="hover:text-chauffeur-gold transition-colors">Home</NuxtLink>
            <span>/</span>
            <span class="text-chauffeur-gold">Routes</span>
          </nav>

          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-px bg-chauffeur-gold" />
            <span class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase">Private Transfer</span>
          </div>

          <h1 class="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-6 leading-tight">
            {{ route.title }}
          </h1>
          <p class="text-chauffeur-text-muted text-lg leading-relaxed max-w-3xl mb-8">
            {{ route.description }}
          </p>

          <!-- Route meta -->
          <div class="flex flex-wrap gap-6">
            <div class="flex items-center gap-2 text-sm">
              <span class="text-chauffeur-gold">📍</span>
              <span class="text-chauffeur-text-muted">{{ route.from }}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <span class="text-chauffeur-gold">→</span>
              <span class="text-chauffeur-text-muted">{{ route.to }}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <span class="text-chauffeur-gold">⏱</span>
              <span class="text-chauffeur-text-muted">{{ route.duration }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Content -->
      <section class="py-24">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <!-- Main content -->
            <div class="lg:col-span-2">
              <h2 class="font-serif text-2xl text-white mb-6">Route Highlights</h2>
              <ul class="space-y-4 mb-12">
                <li
                  v-for="highlight in route.highlights"
                  :key="highlight"
                  class="flex items-start gap-3 p-4 bg-chauffeur-dark border-l-2 border-chauffeur-gold"
                >
                  <span class="text-chauffeur-gold mt-0.5 flex-shrink-0">✓</span>
                  <span class="text-chauffeur-text text-sm leading-relaxed">{{ highlight }}</span>
                </li>
              </ul>

              <div class="bg-chauffeur-dark border border-chauffeur-border p-8">
                <h3 class="font-serif text-xl text-white mb-4">Why Choose Élite Chauffeurs?</h3>
                <p class="text-chauffeur-text-muted text-sm leading-relaxed mb-4">
                  Every transfer we operate is more than a journey from A to B. Our chauffeurs are handpicked for their professionalism, local knowledge, and commitment to exceptional service. Your vehicle is immaculately prepared before each trip, and your chauffeur will be ready and waiting — however early or late your schedule demands.
                </p>
                <p class="text-chauffeur-text-muted text-sm leading-relaxed">
                  Prices are fixed with no surge pricing, all tolls are included, and our 24/7 support team is always on hand for any changes to your plans.
                </p>
              </div>
            </div>

            <!-- Booking sidebar -->
            <div class="lg:col-span-1">
              <div class="luxury-card p-8 sticky top-28">
                <div class="text-center mb-6">
                  <div class="text-xs tracking-widest text-chauffeur-text-muted uppercase mb-2">Fixed Price From</div>
                  <div class="font-serif text-4xl text-chauffeur-gold">€{{ route.price }}</div>
                  <div class="text-xs text-chauffeur-text-muted mt-1">Per vehicle · All inclusive</div>
                </div>

                <div class="space-y-3 mb-6 text-sm text-chauffeur-text-muted">
                  <div class="flex items-center gap-2">
                    <span class="text-chauffeur-gold">✓</span> No surge pricing
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-chauffeur-gold">✓</span> All tolls included
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-chauffeur-gold">✓</span> Free cancellation (24h+)
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-chauffeur-gold">✓</span> 24/7 availability
                  </div>
                </div>

                <NuxtLink
                  :to="`/booking?route=${route.slug}`"
                  class="btn-gold w-full text-center block mb-3"
                >
                  Book This Transfer
                </NuxtLink>
                <a href="tel:+31202345678" class="btn-gold-outline w-full text-center block text-xs">
                  Call to Book
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>

    <template v-else>
      <!-- All routes listing -->
      <section class="py-24 bg-chauffeur-darker border-b border-chauffeur-border/30">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Private Transfers</p>
          <h1 class="section-title mb-4">Popular Routes</h1>
          <div class="gold-line" />
        </div>
      </section>

      <section class="py-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              v-for="r in routes"
              :key="r.id"
              class="luxury-card p-6 group"
            >
              <h2 class="font-serif text-xl text-white mb-2 group-hover:text-chauffeur-gold transition-colors duration-300">
                {{ r.title }}
              </h2>
              <p class="text-sm text-chauffeur-text-muted mb-4 leading-relaxed">{{ r.description }}</p>
              <div class="flex items-center justify-between border-t border-chauffeur-border/30 pt-4">
                <div>
                  <div class="text-xs text-chauffeur-text-muted">From</div>
                  <div class="font-serif text-2xl text-chauffeur-gold">€{{ r.price }}</div>
                </div>
                <NuxtLink :to="`/routes/${r.slug}`" class="btn-gold-outline text-xs px-4 py-2">
                  View Route
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useChauffeurContent } from '~/composables/useChauffeurContent'
import type { Route } from '~/types'

const nuxtRoute = useRoute()
const slug = nuxtRoute.params.slug as string

const { getRouteBySlug, getRoutes } = useChauffeurContent()

const route = computed<Route | undefined>(() => getRouteBySlug(slug))
const routes = getRoutes()

watchEffect(() => {
  if (route.value) {
    useSeoMeta({
      title: `${route.value.title} – Élite Chauffeurs Netherlands`,
      description: route.value.description,
      ogTitle: route.value.title,
      ogDescription: route.value.description,
    })
  } else {
    useSeoMeta({
      title: 'Popular Routes – Élite Chauffeurs Netherlands',
      description:
        'Luxury private chauffeur transfers throughout the Netherlands and beyond. Fixed prices, no surge pricing.',
    })
  }
})
</script>
