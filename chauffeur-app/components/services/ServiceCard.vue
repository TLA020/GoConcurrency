<template>
  <article class="luxury-card p-8 flex flex-col group">
    <!-- Icon + category badge -->
    <div class="flex items-start justify-between mb-5">
      <div class="text-4xl">{{ service.icon }}</div>
      <span class="text-xs tracking-widest uppercase text-chauffeur-gold bg-chauffeur-gold-muted px-3 py-1">
        {{ service.duration }}
      </span>
    </div>

    <!-- Name -->
    <h3 class="font-serif text-2xl text-white mb-3 group-hover:text-chauffeur-gold transition-colors duration-300">
      {{ service.name }}
    </h3>

    <!-- Long description -->
    <p class="text-chauffeur-text-muted text-sm leading-relaxed mb-6 flex-grow">
      {{ service.longDescription }}
    </p>

    <!-- Inclusions -->
    <div class="mb-6">
      <h4 class="text-xs font-semibold tracking-[0.3em] uppercase text-chauffeur-gold mb-3">Inclusions</h4>
      <ul class="space-y-2">
        <li
          v-for="inclusion in service.inclusions.slice(0, 5)"
          :key="inclusion"
          class="flex items-start gap-2 text-sm text-chauffeur-text-muted"
        >
          <span class="text-chauffeur-gold mt-0.5 flex-shrink-0">✓</span>
          {{ inclusion }}
        </li>
        <li v-if="service.inclusions.length > 5" class="text-xs text-chauffeur-text-muted pl-4">
          + {{ service.inclusions.length - 5 }} more inclusions
        </li>
      </ul>
    </div>

    <!-- Price & CTA -->
    <div class="border-t border-chauffeur-border/50 pt-6 flex items-center justify-between">
      <div>
        <div class="text-xs tracking-widest text-chauffeur-text-muted uppercase">From</div>
        <div class="font-serif text-3xl text-chauffeur-gold">€{{ service.startingPrice.toLocaleString() }}</div>
      </div>
      <NuxtLink
        :to="`/booking?service=${service.slug}`"
        class="btn-gold text-xs px-6 py-2.5"
      >
        Book Now
      </NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Service } from '~/types'

defineProps<{
  service: Service
}>()
</script>
