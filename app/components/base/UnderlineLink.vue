<script setup lang="ts">
// A text link whose underline rises to fill the text on hover and focus; the
// text then takes the page background colour. With `back`, the arrow leads the
// text and points left.
const props = defineProps<{ to: string, back?: boolean }>()

const external = computed(() => /^https?:\/\//i.test(props.to))
</script>

<template>
  <NuxtLink
    :to="to"
    :target="external ? '_blank' : undefined"
    class="underline-link"
  >
    <span class="underline-link__content">
      <span
        v-if="back"
        aria-hidden="true"
      >←</span>
      <slot />
      <span
        v-if="!back"
        aria-hidden="true"
      >{{ external ? "↗" : "→" }}</span>
      <span
        v-if="external"
        class="sr-only"
      >(opens in a new tab)</span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.underline-link {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  padding-block-end: 0.12em;
  line-height: 1.1;
}

.underline-link::before {
  position: absolute;
  z-index: -1;
  inset-inline: 0;
  bottom: 0;
  height: max(1px, 0.08em);
  background: currentColor;
  content: "";
  transition: height 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.underline-link__content {
  display: inline-flex;
  gap: 0.15em;
  transition: color 200ms ease-out;
}

.underline-link:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.underline-link:focus-visible::before {
  height: 100%;
}

.underline-link:focus-visible .underline-link__content {
  color: var(--color-bg);
}

@media (hover: hover) {
  .underline-link:hover::before {
    height: 100%;
  }

  .underline-link:hover .underline-link__content {
    color: var(--color-bg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .underline-link::before,
  .underline-link__content {
    transition: none;
  }
}
</style>
