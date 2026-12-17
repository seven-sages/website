<script setup lang="ts">
import { readSingleton } from '@directus/sdk'

const { $directus } = useNuxtApp()
interface IImprint {
  id?: string
  Content: string
  Heading: string
}

const { data: imprintData } = await useAsyncData(
  'page:imprint',
  () => $directus.request(readSingleton('Imprint')) as Promise<IImprint>
)

if (!imprintData.value) {
  throw createError({
    statusCode: 500,
    statusMessage: 'Failed to load imprint page'
  })
}

const imprint = imprintData.value
const content = cleanRichText(imprint.Content)

useSeoMeta({
  title: imprint.Heading,
  description: 'Legal notice for The Seven Sages of Rome project website, provided by Freie Universität Berlin.'
})
</script>

<template>
  <div class="mx-auto max-w-(--breakpoint-2xl) px-4 pt-4 pb-[clamp(6rem,10vw,12rem)] text-primary-900 md:px-8">
    <h1 class="mt-[clamp(2.5rem,5vw,6rem)] mb-[clamp(2.5rem,4vw,5rem)] text-[clamp(2.75rem,5.3vw,6rem)] leading-[0.97] font-normal tracking-[-0.02em]">
      {{ imprint.Heading }}
    </h1>

    <section class="grid grid-cols-1 border-t border-primary-900/20 py-[clamp(2.5rem,5vw,6rem)] md:grid-cols-12 md:gap-x-8">
      <div
        class="rich-text max-w-[65ch] leading-relaxed sm:text-lg md:col-span-7 md:col-start-5 [&_p+p]:mt-4"
        v-html="content"
      />
    </section>
  </div>
</template>
