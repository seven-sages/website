<script setup lang="ts">
withDefaults(
  defineProps<{
    alt?: string
  }>(),
  {
    alt: 'The Seven Sages of Rome'
  }
)
</script>

<template>
  <img
    src="/logo.svg"
    :alt="alt"
  >
</template>
