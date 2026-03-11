<template>
  <article class="luxury-card p-6 flex gap-5 items-start group">
    <!-- Avatar -->
    <div class="w-16 h-16 rounded-full bg-chauffeur-mid border border-chauffeur-gold/30 flex items-center justify-center flex-shrink-0 group-hover:border-chauffeur-gold/60 transition-colors duration-300">
      <span class="font-serif text-xl text-chauffeur-gold">{{ initials }}</span>
    </div>

    <!-- Info -->
    <div class="flex-grow min-w-0">
      <h3 class="font-serif text-lg text-white mb-0.5 group-hover:text-chauffeur-gold transition-colors duration-300">
        {{ chauffeur.name }}
      </h3>
      <p class="text-xs text-chauffeur-gold tracking-widest uppercase mb-3">
        {{ chauffeur.experience }} Years Experience
      </p>

      <p class="text-sm text-chauffeur-text-muted leading-relaxed mb-4 line-clamp-3">
        {{ chauffeur.bio }}
      </p>

      <!-- Languages -->
      <div class="mb-3">
        <span class="text-xs font-semibold tracking-widest text-chauffeur-text-muted uppercase mr-2">Languages:</span>
        <div class="flex flex-wrap gap-1 mt-1">
          <span
            v-for="lang in chauffeur.languages"
            :key="lang"
            class="text-xs bg-chauffeur-gold-muted text-chauffeur-gold px-2 py-0.5"
          >
            {{ lang }}
          </span>
        </div>
      </div>

      <!-- Specialties -->
      <div>
        <span class="text-xs font-semibold tracking-widest text-chauffeur-text-muted uppercase">Specialties:</span>
        <div class="flex flex-wrap gap-1 mt-1">
          <span
            v-for="spec in chauffeur.specialties"
            :key="spec"
            class="text-xs text-chauffeur-text-muted border border-chauffeur-border/50 px-2 py-0.5"
          >
            {{ spec }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Chauffeur } from '~/types'

const props = defineProps<{
  chauffeur: Chauffeur
}>()

const initials = computed(() =>
  props.chauffeur.name
    .split(' ')
    .filter((_, i) => i === 0 || i === props.chauffeur.name.split(' ').length - 1)
    .map((n) => n[0])
    .join('')
)
</script>
