<template>
  <article class="luxury-card p-6 flex flex-col group">
    <!-- Stars -->
    <div class="flex items-center gap-1 mb-4">
      <span
        v-for="i in 5"
        :key="i"
        class="text-lg leading-none transition-colors duration-300"
        :class="i <= testimonial.rating ? 'text-chauffeur-gold' : 'text-chauffeur-border'"
      >
        ★
      </span>
      <span class="text-xs text-chauffeur-text-muted ml-2">{{ testimonial.rating }}.0</span>
    </div>

    <!-- Quote -->
    <blockquote class="flex-grow">
      <span class="font-serif text-4xl text-chauffeur-gold/30 leading-none block mb-2">"</span>
      <p class="text-chauffeur-text text-sm leading-relaxed -mt-4">{{ testimonial.text }}</p>
    </blockquote>

    <!-- Service badge -->
    <div class="my-4">
      <span class="text-xs bg-chauffeur-gold-muted text-chauffeur-gold px-3 py-1 tracking-widest uppercase">
        {{ testimonial.service }}
      </span>
    </div>

    <!-- Author -->
    <div class="border-t border-chauffeur-border/30 pt-4 flex items-center justify-between">
      <div>
        <p class="font-semibold text-sm text-white">{{ testimonial.name }}</p>
        <p class="text-xs text-chauffeur-text-muted">{{ testimonial.country }}</p>
      </div>
      <time class="text-xs text-chauffeur-text-muted">{{ formattedDate }}</time>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Testimonial } from '~/types'

const props = defineProps<{
  testimonial: Testimonial
}>()

const formattedDate = computed(() => {
  const date = new Date(props.testimonial.date)
  return date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
})
</script>
