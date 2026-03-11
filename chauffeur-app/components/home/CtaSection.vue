<template>
  <section class="py-24 relative overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 bg-chauffeur-darkest" />
    <div class="absolute inset-0 opacity-20"
      style="background: radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.3) 0%, transparent 70%)" />

    <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <!-- Decorative element -->
      <div class="flex items-center justify-center gap-4 mb-8">
        <div class="w-16 h-px bg-chauffeur-gold opacity-50" />
        <span class="text-chauffeur-gold text-2xl">✦</span>
        <div class="w-16 h-px bg-chauffeur-gold opacity-50" />
      </div>

      <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-6">
        Ready to Experience <em class="text-chauffeur-gold not-italic">True Luxury?</em>
      </h2>

      <p class="text-chauffeur-text-muted text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
        Reserve your private chauffeur today and discover the Netherlands through the eyes of someone who knows it intimately — from the finest perspectives, in absolute comfort.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <NuxtLink to="/booking" class="btn-gold min-w-[200px]">
          Reserve Your Chauffeur
        </NuxtLink>
        <a href="tel:+31202345678" class="btn-gold-outline min-w-[200px]">
          Call Us Now
        </a>
      </div>

      <p class="text-xs text-chauffeur-text-muted mt-8 tracking-widest uppercase">
        Available 24/7 · Amsterdam-based · Trusted by 200+ guests
      </p>
    </div>
  </section>
</template>
