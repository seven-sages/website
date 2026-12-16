<script setup lang="ts">
defineProps<{
  name: string
  link: string
  external?: boolean
}>()
</script>

<template>
  <NuxtLink
    :to="link"
    :target="external ? '_blank' : undefined"
    class="text-base text-primary-900 transition duration-100 hover:text-primary-900"
  >
    <LayoutCenterUnderline>
      {{ name }}
    </LayoutCenterUnderline>
    <BaseExternalMark v-if="external" />
  </NuxtLink>
</template>
