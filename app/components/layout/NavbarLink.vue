<script setup lang="ts">
const props = defineProps<{
  name: string
  link: string
  external?: boolean
}>()

const route = useRoute()

// Keeps a section highlighted on its subpages, such as /team on a profile.
const inSection = computed(() => !props.external && route.path.startsWith(`${props.link}/`))
</script>

<template>
  <NuxtLink
    :to="link"
    :target="external ? '_blank' : undefined"
    class="text-base text-primary-900 transition duration-100 hover:text-primary-900"
    :class="{ 'font-bold': inSection }"
  >
    <LayoutCenterUnderline>
      {{ name }}
    </LayoutCenterUnderline>
    <BaseExternalMark v-if="external" />
  </NuxtLink>
</template>
