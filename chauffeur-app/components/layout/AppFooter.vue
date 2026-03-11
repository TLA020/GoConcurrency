<template>
  <footer class="bg-chauffeur-darker border-t border-chauffeur-border/50 mt-auto">
    <!-- Main Footer Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- Brand Column -->
        <div class="lg:col-span-1">
          <div class="font-serif text-2xl font-bold tracking-wider text-chauffeur-gold mb-2">
            ÉLITE CHAUFFEURS
          </div>
          <p class="text-xs tracking-[0.3em] text-chauffeur-text-muted uppercase mb-4">Netherlands</p>
          <p class="text-chauffeur-text-muted text-sm leading-relaxed mb-6">
            The Netherlands' premier private chauffeur service. Serving discerning travellers, executives, and luxury tourism clients since 2010.
          </p>
          <div class="flex items-center gap-2">
            <span class="text-chauffeur-gold text-sm">★★★★★</span>
            <span class="text-xs text-chauffeur-text-muted">5.0 · 200+ reviews</span>
          </div>
        </div>

        <!-- Services Column -->
        <div>
          <h3 class="text-xs font-semibold tracking-[0.3em] uppercase text-chauffeur-gold mb-6">Services</h3>
          <ul class="space-y-3">
            <li v-for="link in serviceLinks" :key="link.to">
              <NuxtLink :to="link.to" class="text-sm text-chauffeur-text-muted hover:text-chauffeur-gold transition-colors duration-300">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Routes Column -->
        <div>
          <h3 class="text-xs font-semibold tracking-[0.3em] uppercase text-chauffeur-gold mb-6">Popular Routes</h3>
          <ul class="space-y-3">
            <li v-for="route in popularRoutes" :key="route.to">
              <NuxtLink :to="route.to" class="text-sm text-chauffeur-text-muted hover:text-chauffeur-gold transition-colors duration-300">
                {{ route.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Column -->
        <div>
          <h3 class="text-xs font-semibold tracking-[0.3em] uppercase text-chauffeur-gold mb-6">Contact</h3>
          <ul class="space-y-4 text-sm text-chauffeur-text-muted">
            <li class="flex gap-3">
              <span class="text-chauffeur-gold mt-0.5">📍</span>
              <span>Keizersgracht 158<br>1015 CX Amsterdam<br>Netherlands</span>
            </li>
            <li class="flex gap-3">
              <span class="text-chauffeur-gold">📞</span>
              <a href="tel:+31202345678" class="hover:text-chauffeur-gold transition-colors">+31 20 234 5678</a>
            </li>
            <li class="flex gap-3">
              <span class="text-chauffeur-gold">✉️</span>
              <a href="mailto:reservations@elitechauffeurs.nl" class="hover:text-chauffeur-gold transition-colors break-all">
                reservations@elitechauffeurs.nl
              </a>
            </li>
            <li class="flex gap-3">
              <span class="text-chauffeur-gold">🕐</span>
              <span>Available 24 hours, 7 days a week</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-chauffeur-border/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-chauffeur-text-muted text-center sm:text-left">
          © {{ new Date().getFullYear() }} Élite Chauffeurs Netherlands BV. All rights reserved.
        </p>
        <div class="flex gap-6 text-xs text-chauffeur-text-muted">
          <a href="#" class="hover:text-chauffeur-gold transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-chauffeur-gold transition-colors">Terms of Service</a>
          <a href="#" class="hover:text-chauffeur-gold transition-colors">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const serviceLinks = [
  { label: 'Full-Day Chauffeur', to: '/services' },
  { label: 'Airport Transfers', to: '/services' },
  { label: 'Bespoke Tours', to: '/services' },
  { label: 'On-Demand Service', to: '/services' },
  { label: 'Book Now', to: '/booking' },
]

const popularRoutes = [
  { label: 'Amsterdam ↔ Schiphol', to: '/routes/amsterdam-schiphol-airport-transfer' },
  { label: 'Amsterdam → Rotterdam', to: '/routes/amsterdam-to-rotterdam-chauffeur' },
  { label: 'Amsterdam → The Hague', to: '/routes/amsterdam-to-the-hague-chauffeur' },
  { label: 'Keukenhof Tulip Tour', to: '/routes/amsterdam-keukenhof-tulip-tour' },
  { label: 'Amsterdam → Bruges', to: '/routes/amsterdam-to-bruges-day-trip' },
]
</script>
