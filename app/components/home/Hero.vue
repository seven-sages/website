<script setup lang="ts">
const { getAssetUrl: img } = useDirectusAssetUrl()

interface HeroData {
  id?: string | number
  Header: string
  Tagline: string
  Image: {
    id: string
    title: string | null
    description: string | null
  } | null
}

defineProps<{
  hero?: HeroData | null
}>()

// The hero logo shrinks and slides into the navbar logo's place as the page
// scrolls. Once it lands, the navbar shows its own logo and this one hides.
// With reduced motion it stays put and scrolls away under the navbar, and the
// navbar logo appears once it has gone.
const logoDocked = useState('hero-logo-docked', () => false)
const logoSlot = ref<HTMLElement>()
const logo = ref<HTMLElement>()
const moving = ref(true)

let frame = 0

function update() {
  frame = 0

  const navLogo = [...document.querySelectorAll<HTMLElement>('[data-nav-logo]')]
    .find(element => element.offsetParent !== null)

  if (!logoSlot.value || !logo.value || !navLogo) {
    return
  }

  const start = logoSlot.value.getBoundingClientRect()
  const target = navLogo.getBoundingClientRect()

  if (!start.width || !target.width) {
    return
  }

  // Lands as the hero logo's bottom edge would reach the navbar logo's, so it
  // drifts up a little slower than the page instead of snapping into place.
  const scrollY = window.scrollY
  const startTop = start.top + scrollY
  const distance = start.bottom + scrollY - target.bottom
  const progress = distance > 0 ? Math.min(Math.max(scrollY / distance, 0), 1) : 1

  if (!moving.value) {
    logoDocked.value = start.bottom <= target.bottom
    return
  }

  const scale = 1 + (target.width / start.width - 1) * progress
  const x = (target.left - start.left) * progress
  const y = startTop + (target.top - startTop) * progress - (startTop - scrollY)

  logo.value.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`
  logoDocked.value = progress >= 1
}

function scheduleUpdate() {
  frame ||= requestAnimationFrame(update)
}

onMounted(() => {
  moving.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  update()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  window.addEventListener('load', scheduleUpdate)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  window.removeEventListener('load', scheduleUpdate)
  logoDocked.value = false
})
</script>

<template>
  <section
    v-if="hero"
    class="bg-[#FCFCFA] px-8 pt-4 pb-2 text-primary-900"
  >
    <div class="grid grid-cols-1 gap-y-6 pt-[clamp(0.5rem,1.5vw,1.5rem)] pb-[clamp(2rem,4vw,4rem)] md:grid-cols-12 md:items-end md:gap-x-8">
      <div
        class="sr-only"
        v-html="hero.Header"
      />
      <div
        ref="logoSlot"
        class="aspect-[100.09/60.61] h-[clamp(8rem,17vw,17rem)] justify-self-start md:col-span-7"
      >
        <div
          ref="logo"
          class="pointer-events-none h-full"
          :class="[moving && 'relative z-60 origin-top-left will-change-transform', { invisible: logoDocked }]"
        >
          <LayoutProjectLogo
            alt=""
            class="h-full w-auto"
          />
        </div>
      </div>
      <div
        class="max-w-[44ch] leading-relaxed text-pretty text-primary-800 sm:text-xl md:col-span-5"
        v-html="hero.Tagline"
      />
    </div>

    <figure v-if="hero.Image">
      <div class="parallax relative h-[clamp(18rem,58vh,46rem)] overflow-hidden bg-primary-100">
        <img
          :src="img(hero.Image.id, { format: 'webp', quality: 60 }) ?? undefined"
          loading="eager"
          :alt="hero.Image.title ?? hero.Image.description ?? ''"
          class="size-full object-cover object-center"
        >
      </div>
      <figcaption
        v-if="hero.Image.description"
        class="mt-3 text-sm whitespace-pre-line text-primary-800"
        v-text="hero.Image.description"
      />
    </figure>
  </section>
</template>

<style scoped>
/* The image moves down more slowly than the page as it scrolls away, so it
   seems to sit further back than the text. */
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .parallax {
      --drift: 12svh;
    }

    .parallax > img {
      position: absolute;
      top: calc(-1 * var(--drift));
      left: 0;
      height: calc(100% + var(--drift));
      animation: parallax linear both;
      animation-timeline: scroll(root);
      animation-range: 0 100svh;
    }
  }
}

@keyframes parallax {
  to {
    translate: 0 var(--drift);
  }
}
</style>
