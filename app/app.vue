<script setup lang="ts">
// Titles, descriptions, canonical URLs, Open Graph tags and Schema.org come
// from the site config in nuxt.config.ts and from each page's useSeoMeta.
useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: '/favicon-light.svg',
      media: '(prefers-color-scheme: light)'
    },
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: '/favicon-dark.svg',
      media: '(prefers-color-scheme: dark)'
    },
    {
      rel: 'icon',
      href: '/favicon.ico'
    }
  ]
})
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <LayoutCursorRing />
  </UApp>
</template>
