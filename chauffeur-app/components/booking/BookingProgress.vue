<template>
  <div class="flex items-center justify-between mb-8">
    <div
      v-for="(step, index) in steps"
      :key="step.number"
      class="flex items-center flex-1"
    >
      <!-- Step circle + label -->
      <div class="flex flex-col items-center">
        <div
          class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300"
          :class="getStepClass(step.number)"
        >
          <span v-if="currentStep > step.number" class="text-chauffeur-darkest">✓</span>
          <span v-else>{{ step.number }}</span>
        </div>
        <span
          class="text-xs tracking-wider uppercase mt-2 hidden sm:block transition-colors duration-300"
          :class="currentStep === step.number ? 'text-chauffeur-gold' : currentStep > step.number ? 'text-chauffeur-text-muted' : 'text-chauffeur-border'"
        >
          {{ step.label }}
        </span>
      </div>

      <!-- Connector line -->
      <div
        v-if="index < steps.length - 1"
        class="flex-1 h-0.5 mx-3 transition-all duration-500"
        :class="currentStep > step.number ? 'bg-chauffeur-gold' : 'bg-chauffeur-border'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  currentStep: number
}>()

const steps = [
  { number: 1, label: 'Trip Details' },
  { number: 2, label: 'Vehicle & Extras' },
  { number: 3, label: 'Your Info' },
  { number: 4, label: 'Confirm' },
]

const getStepClass = (stepNumber: number) => {
  if (props.currentStep > stepNumber) {
    return 'bg-chauffeur-gold border-chauffeur-gold text-chauffeur-darkest'
  }
  if (props.currentStep === stepNumber) {
    return 'border-chauffeur-gold text-chauffeur-gold bg-transparent'
  }
  return 'border-chauffeur-border text-chauffeur-border bg-transparent'
}
</script>
