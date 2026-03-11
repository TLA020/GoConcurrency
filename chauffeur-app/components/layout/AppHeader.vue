<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="isScrolled ? 'bg-chauffeur-darker/95 backdrop-blur-md shadow-luxury border-b border-chauffeur-border/50' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex flex-col group" @click="closeMenu">
          <span class="font-serif text-xl font-bold tracking-wider text-chauffeur-gold group-hover:text-chauffeur-gold-light transition-colors duration-300">
            ÉLITE CHAUFFEURS
          </span>
          <span class="text-xs tracking-[0.3em] text-chauffeur-text-muted uppercase font-light">Netherlands</span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-xs font-semibold tracking-[0.2em] uppercase text-chauffeur-text-muted hover:text-chauffeur-gold transition-colors duration-300 relative group"
          >
            {{ link.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-px bg-chauffeur-gold group-hover:w-full transition-all duration-300" />
          </NuxtLink>
          <NuxtLink
            to="/booking"
            class="btn-gold text-xs px-6 py-2.5"
          >
            Book Now
          </NuxtLink>
        </nav>

        <!-- Mobile Hamburger -->
        <button
          class="md:hidden flex flex-col gap-1.5 p-2 group"
          aria-label="Toggle menu"
          @click="toggleMenu"
        >
          <span
            class="w-6 h-0.5 bg-chauffeur-gold transition-all duration-300"
            :class="menuOpen ? 'rotate-45 translate-y-2' : ''"
          />
          <span
            class="w-6 h-0.5 bg-chauffeur-gold transition-all duration-300"
            :class="menuOpen ? 'opacity-0' : ''"
          />
          <span
            class="w-6 h-0.5 bg-chauffeur-gold transition-all duration-300"
            :class="menuOpen ? '-rotate-45 -translate-y-2' : ''"
          />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="menuOpen"
        class="md:hidden bg-chauffeur-darker/98 backdrop-blur-md border-t border-chauffeur-border/50"
      >
        <nav class="flex flex-col px-6 py-6 gap-4">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-sm font-semibold tracking-[0.2em] uppercase text-chauffeur-text-muted hover:text-chauffeur-gold transition-colors duration-300 py-2 border-b border-chauffeur-border/30"
            @click="closeMenu"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            to="/booking"
            class="btn-gold mt-2 text-center"
            @click="closeMenu"
          >
            Book Now
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 50)
const menuOpen = ref(false)

const toggleMenu = () => { menuOpen.value = !menuOpen.value }
const closeMenu = () => { menuOpen.value = false }

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Fleet', to: '/fleet' },
  { label: 'Routes', to: '/routes/amsterdam-schiphol-airport-transfer' },
  { label: 'Reviews', to: '/reviews' },
]
</script>
