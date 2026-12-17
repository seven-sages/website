<script setup lang="ts">
import { navLinks } from '~/constants/navigation'

const emit = defineEmits(['toggleDrawer'])

// On the home page the hero logo flies into this spot; see components/home/Hero.vue.
const route = useRoute()
const heroLogoDocked = useState('hero-logo-docked', () => false)
const hideLogo = computed(() => route.path === '/' && !heroLogoDocked.value)
</script>

<template>
  <header
    class="sticky top-0 z-50"
    data-scroll-reveal-ignore
  >
    <div class="w-full bg-[#FCFCFA] px-8 py-1 sm:hidden">
      <div class="flex items-center justify-between">
        <NuxtLink
          to="/"
          class="items-center"
          aria-label="The Seven Sages of Rome"
        >
          <LayoutProjectLogo
            data-nav-logo
            class="h-10 w-auto md:h-10"
            :class="{ invisible: hideLogo }"
          />
        </NuxtLink>

        <button
          type="button"
          aria-label="Open Navigation Drawer"
          class="inline-flex items-center gap-2 rounded-lg bg-gray-200 px-2.5 py-2 text-sm font-semibold text-primary-800 ring-indigo-300 hover:bg-gray-300 focus-visible:ring active:text-primary-800 md:text-base"
          @click="emit('toggleDrawer')"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>

    <div class="hidden bg-[#FCFCFA] px-8 sm:block">
      <div class="mx-auto flex h-14 items-center justify-between">
        <NuxtLink
          to="/"
          class="items-center"
          aria-label="The Seven Sages of Rome"
        >
          <LayoutProjectLogo
            data-nav-logo
            class="h-10 w-auto"
            :class="{ invisible: hideLogo }"
          />
        </NuxtLink>

        <nav class="flex items-center gap-5 md:gap-7 lg:gap-10">
          <LayoutNavbarLink
            v-for="link in navLinks"
            :key="link.name"
            :link="link.link"
            :name="link.name"
            :external="link.external"
          />
        </nav>
      </div>
    </div>
  </header>
</template>
