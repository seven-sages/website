<script setup lang="ts">
// Large text whose words brighten one after another as it scrolls into view.
// The reveal trails the scroll position slightly so it eases instead of
// tracking the wheel exactly. Screen readers get the plain text.
const props = defineProps<{
  text: string
}>()

const words = computed(() => props.text.trim().split(/\s+/))

// Share of the view timeline (0 = top edge entering the bottom of the
// viewport, 1 = bottom edge leaving the top) over which the words brighten.
const REVEAL_START = 0.1
const REVEAL_END = 0.35
// How long the reveal takes to catch up with the scroll position, in ms.
const EASING_TIME = 320

const statement = ref<HTMLElement>()
const moving = ref(false)

let reveal = 0
let lastTime = 0
let frame = 0

function targetReveal(element: HTMLElement) {
  const rect = element.getBoundingClientRect()
  const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)

  return Math.min(Math.max((progress - REVEAL_START) / (REVEAL_END - REVEAL_START), 0), 1)
}

function setReveal(element: HTMLElement, value: number) {
  reveal = value
  element.style.setProperty('--reveal', value.toFixed(4))
}

function step(time: number) {
  frame = 0

  const element = statement.value

  if (!element) {
    return
  }

  const target = targetReveal(element)
  const elapsed = lastTime ? time - lastTime : 16
  const next = reveal + (target - reveal) * (1 - Math.exp(-elapsed / EASING_TIME))

  if (Math.abs(target - next) < 0.001) {
    setReveal(element, target)
    lastTime = 0
    return
  }

  setReveal(element, next)
  lastTime = time
  frame = requestAnimationFrame(step)
}

function schedule() {
  frame ||= requestAnimationFrame(step)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !statement.value) {
    return
  }

  setReveal(statement.value, targetReveal(statement.value))
  moving.value = true
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
})
</script>

<template>
  <p
    ref="statement"
    class="statement"
    :class="{ 'statement--moving': moving }"
    :style="{ '--words': words.length }"
    data-scroll-reveal-ignore
  >
    <span class="sr-only">{{ text }}</span>
    <span aria-hidden="true">
      <template
        v-for="(word, index) in words"
        :key="index"
      >
        <span
          class="statement__word"
          :style="{ '--position': index }"
        >{{ word }}</span>{{ ' ' }}
      </template>
    </span>
  </p>
</template>

<style scoped>
.statement__word {
  display: inline-block;
  white-space: nowrap;
}

.statement__word:first-child {
  margin-inline-start: 9vw;
}

@media (width <= 740px) {
  .statement__word:first-child {
    margin-inline-start: 0;
  }
}

.statement--moving {
  /* How many words are mid-reveal at once. */
  --reveal-span: 5;
}

.statement--moving .statement__word {
  --shown: clamp(0, (var(--reveal, 1) * (var(--words) + var(--reveal-span)) - var(--position)) / var(--reveal-span), 1);

  opacity: calc(0.3 + var(--shown) * 0.7);
}
</style>
