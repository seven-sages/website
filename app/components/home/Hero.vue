<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'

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

const { y } = useWindowScroll({ behavior: 'smooth' })
const { height } = useWindowSize()
</script>

<template>
  <div
    v-if="hero"
    class="bg-[#FCFCFA] px-8 py-4"
  >
    <section
      class="relative flex h-[calc(100dvh-150px)] w-full shrink-0 items-center justify-center overflow-hidden bg-gray-100"
    >
      <img
        v-if="hero.Image"
        :src="img(hero.Image.id, { format: 'webp', quality: 40 }) ?? undefined"
        loading="eager"
        :alt="hero.Image.title ?? hero.Image.description ?? ''"
        class="parallax absolute inset-0 h-full w-full object-cover object-center saturate-[.9]"
        :class="{ 'saturate-[.7]': y > 0 }"
      >

      <div class="absolute inset-0 bg-black opacity-70 mix-blend-multiply" />

      <div class="relative flex h-full w-full items-center justify-center p-4">
        <div class="flex flex-col items-center gap-3 text-center">
          <h1 class="max-w-4xl self-center text-center text-5xl leading-none font-semibold text-white max-[400px]:text-[1.8rem] md:text-[4rem] 2xl:max-w-full">
            {{ plainText(hero.Header) }}
          </h1>
          <span
            class="max-w-10/12 self-center text-center text-[1.3rem] leading-tight font-normal text-white md:max-w-8/12 md:text-[1.8rem] lg:max-w-[48ch]"
            v-html="hero.Tagline"
          />
        </div>
      </div>
      <UPopover
        v-if="hero.Image?.description"
        :content="{ side: 'top', align: 'start', sideOffset: 8 }"
      >
        <button
          type="button"
          aria-label="Image credit"
          class="absolute bottom-4 left-4 z-10 flex size-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:bg-white/15 focus-visible:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <Icon
            name="ph:info-light"
            class="size-6"
          />
        </button>
        <template #content>
          <p
            class="max-w-xs p-3 text-sm leading-snug whitespace-pre-line text-primary-900"
            v-text="hero.Image.description"
          />
        </template>
      </UPopover>
      <button
        aria-label="scroll down"
        class="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 animate-bounce duration-700"
        @click="y = height"
      >
        <Icon
          name="ph:caret-down-light"
          class="size-8 text-white"
        />
      </button>
    </section>
  </div>
</template>

<style scoped>
/* The image moves down more slowly than the page as it scrolls away, so it
   seems to sit further back than the text. */
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .parallax {
      --drift: 15svh;

      top: calc(-1 * var(--drift));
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
