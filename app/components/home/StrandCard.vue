<script setup lang="ts">
const props = defineProps<{
  header?: string
  content?: string
  link?: string
  img?: string
  caption?: string
  position: number
}>()

// The image alternates sides strand by strand, and every two strands the text
// switches between sitting beside the image and sitting under it.
const beside = 'md:flex md:gap-x-[clamp(1.5rem,2.5vw,3rem)]'
// `frame` places the image and its caption; `media` shapes the image itself.
const besideFrame = 'md:w-[min(66%,calc((85svh-8rem)*1.5))] md:flex-none'

const layouts = {
  besideLeft: {
    row: beside,
    frame: besideFrame,
    media: 'md:aspect-3/2',
    text: 'md:flex-1 md:justify-end'
  },
  besideRight: {
    row: beside,
    frame: `md:order-2 ${besideFrame}`,
    media: 'md:aspect-3/2',
    text: 'md:order-1 md:flex-1 md:items-end md:justify-center md:text-right'
  },
  belowLeft: {
    row: '',
    frame: 'md:me-[34%]',
    media: 'md:aspect-2/1 md:max-h-[80svh]',
    text: ''
  },
  belowRight: {
    row: '',
    frame: 'md:ms-[34%]',
    media: 'md:aspect-2/1 md:max-h-[80svh]',
    text: 'md:ms-[34%]'
  }
}

const external = computed(() => /^https?:\/\//i.test(props.link ?? ''))

const layout = computed(() => {
  const left = props.position % 2 === 0
  const below = Math.floor(props.position / 2) % 2 === 1

  if (below) {
    return left ? layouts.belowLeft : layouts.belowRight
  }

  return left ? layouts.besideLeft : layouts.besideRight
})
</script>

<template>
  <article
    class="grid gap-[clamp(1rem,1.6vw,1.75rem)] text-primary-900"
    :class="layout.row"
  >
    <figure
      class="min-w-0"
      :class="layout.frame"
    >
      <NuxtLink
        :to="link"
        :target="external ? '_blank' : undefined"
        tabindex="-1"
        aria-hidden="true"
        data-cursor-open
        class="halftone drift relative block aspect-4/3 overflow-hidden bg-primary-100"
        :class="layout.media"
      >
        <img
          :src="img"
          alt=""
          loading="lazy"
          class="block size-full object-cover"
        >
      </NuxtLink>
      <figcaption
        v-if="caption"
        class="mt-3 text-sm whitespace-pre-line text-primary-800"
        v-text="caption"
      />
    </figure>
    <div
      class="flex min-w-0 flex-col items-start gap-[clamp(1.25rem,2vw,2rem)]"
      :class="layout.text"
    >
      <h3 class="max-w-[26ch] text-[clamp(1.75rem,3vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-balance">
        {{ header }}
      </h3>
      <p class="max-w-[42ch] text-[clamp(1.15rem,1.6vw,2rem)] leading-[1.2] tracking-[-0.02em] text-pretty">
        {{ content }}
      </p>
      <BaseUnderlineLink
        v-if="link"
        :to="link"
        class="text-[clamp(1.05rem,1.3vw,1.6rem)]"
      >
        {{ external ? 'Open' : 'More' }}
      </BaseUnderlineLink>
    </div>
  </article>
</template>

<style scoped>
/* The image drifts within its frame as the frame scrolls into view. */
@supports (animation-timeline: view()) {
  @media (width >= 768px) and (prefers-reduced-motion: no-preference) {
    .drift {
      --drift: 5svh;
      view-timeline: --strand-drift;
    }

    .drift > img {
      position: absolute;
      top: calc(-1 * var(--drift));
      left: 0;
      width: 100%;
      max-width: none;
      height: calc(100% + 2 * var(--drift));
      animation: drift linear both;
      animation-timeline: --strand-drift;
      animation-range: entry;
    }
  }
}

@keyframes drift {
  from {
    translate: 0 calc(-1 * var(--drift));
  }

  to {
    translate: 0 var(--drift);
  }
}

.halftone {
  position: relative;
  isolation: isolate;
}

.halftone img {
  filter: brightness(88%) contrast(130%) saturate(105%);
}

.halftone::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    repeating-linear-gradient(
      0deg,
      rgba(28, 28, 28, 0.05) 0 1px,
      transparent 1px 2px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(245, 245, 245, 0.04) 0 1px,
      transparent 1px 2px
    );
  mix-blend-mode: soft-light;
  opacity: 0.5;
}

.halftone::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      circle at 1px 1px,
      rgba(0, 255, 255, 0.34) 0 1px,
      transparent 1px
    ),
    radial-gradient(
      circle at 2px 1px,
      rgba(255, 0, 255, 0.34) 0 1px,
      transparent 1px
    ),
    radial-gradient(
      circle at 1px 2px,
      rgba(255, 220, 0, 0.3) 0 1px,
      transparent 1px
    ),
    radial-gradient(
      circle at 2px 2px,
      rgba(24, 27, 32, 0.22) 0 1px,
      transparent 1px
    );
  background-size: 3px 3px;
  mix-blend-mode: multiply;
  opacity: 0.48;
  filter: blur(1px);
}
</style>
