<template>
  <section class="py-24 bg-chauffeur-dark">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center mb-16">
        <p class="text-xs font-semibold tracking-[0.4em] text-chauffeur-gold uppercase mb-4">Common Questions</p>
        <h2 class="section-title mb-4">Frequently Asked Questions</h2>
        <div class="gold-line" />
      </div>

      <!-- Accordion -->
      <div class="space-y-3">
        <div
          v-for="faq in faqs"
          :key="faq.id"
          class="border border-chauffeur-border/50 transition-all duration-300"
          :class="openFaq === faq.id ? 'border-chauffeur-gold/40' : 'hover:border-chauffeur-border'"
        >
          <button
            class="w-full text-left px-6 py-5 flex items-center justify-between gap-4 group"
            @click="toggleFaq(faq.id)"
          >
            <span
              class="font-serif text-base font-medium transition-colors duration-300"
              :class="openFaq === faq.id ? 'text-chauffeur-gold' : 'text-white group-hover:text-chauffeur-gold'"
            >
              {{ faq.question }}
            </span>
            <span
              class="flex-shrink-0 w-6 h-6 flex items-center justify-center border border-chauffeur-gold/40 text-chauffeur-gold transition-transform duration-300"
              :class="openFaq === faq.id ? 'rotate-45' : ''"
            >
              +
            </span>
          </button>

          <Transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-96"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100 max-h-96"
            leave-to-class="opacity-0 max-h-0"
          >
            <div v-if="openFaq === faq.id" class="overflow-hidden">
              <div class="px-6 pb-6 text-chauffeur-text-muted text-sm leading-relaxed border-t border-chauffeur-border/30 pt-4">
                {{ faq.answer }}
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { FAQ } from '~/types'

const props = defineProps<{
  faqs: FAQ[]
}>()

const openFaq = ref<string | null>(null)

const toggleFaq = (id: string) => {
  openFaq.value = openFaq.value === id ? null : id
}
</script>
