<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Background gradient -->
    <div class="absolute inset-0 bg-hero-gradient" />
    <!-- Gold shimmer overlay -->
    <div class="absolute inset-0 opacity-10"
      style="background: radial-gradient(ellipse at 60% 40%, rgba(201,168,76,0.4) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(201,168,76,0.2) 0%, transparent 50%)" />
    <!-- Texture lines -->
    <div class="absolute inset-0 opacity-5"
      style="background-image: repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px)" />

    <!-- Content -->
    <div class="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-20">
      <!-- Pre-heading -->
      <div class="flex items-center justify-center gap-4 mb-8 animate-fade-in">
        <div class="w-12 h-px bg-chauffeur-gold opacity-60" />
        <span class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase">Private Chauffeur Service</span>
        <div class="w-12 h-px bg-chauffeur-gold opacity-60" />
      </div>

      <!-- Main heading -->
      <h1 class="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up">
        Experience the Netherlands<br>
        <em class="text-chauffeur-gold not-italic">in Unparalleled Luxury</em>
      </h1>

      <!-- Subtitle -->
      <p class="text-lg sm:text-xl text-chauffeur-text-muted max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up" style="animation-delay: 0.2s">
        From Amsterdam's golden-age canals to the tulip fields of Keukenhof — our distinguished chauffeurs bring the Netherlands to life in the world's finest vehicles.
      </p>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style="animation-delay: 0.4s">
        <NuxtLink to="/booking" class="btn-gold min-w-[220px]">
          Book a Chauffeur
        </NuxtLink>
        <NuxtLink to="/booking?service=bespoke-tours" class="btn-gold-outline min-w-[220px]">
          Plan a Bespoke Tour
        </NuxtLink>
      </div>

      <!-- Trust indicators -->
      <div class="flex flex-wrap items-center justify-center gap-8 mt-16 animate-fade-in" style="animation-delay: 0.6s">
        <div v-for="stat in stats" :key="stat.label" class="text-center">
          <div class="font-serif text-2xl font-bold text-chauffeur-gold">{{ stat.value }}</div>
          <div class="text-xs tracking-widest text-chauffeur-text-muted uppercase mt-1">{{ stat.label }}</div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-scroll">
      <span class="text-xs tracking-[0.3em] text-chauffeur-text-muted uppercase">Scroll</span>
      <div class="w-px h-8 bg-gradient-to-b from-chauffeur-gold to-transparent" />
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { value: '14+', label: 'Years of Excellence' },
  { value: '200+', label: '5-Star Reviews' },
  { value: '24/7', label: 'At Your Service' },
  { value: '5', label: 'Luxury Vehicles' },
]
</script>
