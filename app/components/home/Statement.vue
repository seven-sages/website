<script setup lang="ts">
// Large text whose letters straighten, grow and fade in one after another as
// it scrolls into view. Screen readers get the plain text.
const props = defineProps<{
  text: string
}>()

const words = computed(() => {
  let position = 0

  return props.text
    .trim()
    .split(/\s+/)
    .map(word => [...word].map(letter => ({ letter, position: position++ })))
})

const letterCount = computed(() => words.value.reduce((count, word) => count + word.length, 0))
</script>

<template>
  <p
    class="statement"
    :style="{ '--letters': letterCount }"
    data-scroll-reveal-ignore
  >
    <span class="sr-only">{{ text }}</span>
    <span aria-hidden="true">
      <template
        v-for="(word, index) in words"
        :key="index"
      >
        <span class="statement__word">
          <span
            v-for="{ letter, position } in word"
            :key="position"
            class="statement__letter"
            :style="{ '--position': position }"
          >{{ letter }}</span>
        </span>{{ ' ' }}
      </template>
    </span>
  </p>
</template>

<style scoped>
@property --reveal {
  syntax: "<number>";
  inherits: true;
  initial-value: 1;
}

.statement__word {
  display: inline-block;
  white-space: nowrap;
}

.statement__letter {
  display: inline-block;
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .statement {
      /* How many letters are mid-reveal at once. */
      --reveal-span: 14;

      animation: statement-reveal linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 40%;
    }

    .statement__letter {
      --shown: clamp(0, (var(--reveal) * (var(--letters) + var(--reveal-span)) - var(--position)) / var(--reveal-span), 1);

      opacity: var(--shown);
      transform: rotate(calc(15deg * (1 - var(--shown)))) scale(calc(0.6 + var(--shown) * 0.4));
      transform-origin: 50% 80%;
    }
  }
}

@keyframes statement-reveal {
  from {
    --reveal: 0;
  }

  to {
    --reveal: 1;
  }
}
</style>
