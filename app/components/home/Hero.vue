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
</script>

<template>
  <section
    v-if="hero"
    class="bg-[#FCFCFA] px-8 pt-4 pb-2 text-primary-900"
  >
    <div class="grid grid-cols-1 gap-y-6 pt-[clamp(1.5rem,4vw,4.5rem)] pb-[clamp(2rem,4vw,4rem)] md:grid-cols-12 md:items-end md:gap-x-8">
      <div
        class="text-[clamp(2.75rem,6.5vw,7.5rem)] leading-[0.95] font-normal tracking-[-0.02em] text-balance md:col-span-7 [&_h1]:font-normal [&_h2]:font-normal"
        v-html="hero.Header"
      />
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
