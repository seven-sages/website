<script setup lang="ts">
import { readSingleton } from '@directus/sdk'

const { $directus } = useNuxtApp()

interface IAboutSection {
  id?: string
  Content: string
  Heading: string
}

const { data: sections } = await useAsyncData('page:about', async () => {
  const [gender, genre] = await Promise.all([
    $directus.request(readSingleton('Gender')) as Promise<IAboutSection>,
    $directus.request(readSingleton('Genre')) as Promise<IAboutSection>
  ])

  return [
    { anchor: 'gender', ...gender },
    { anchor: 'genre', ...genre }
  ]
})

if (!sections.value) {
  throw createError({
    statusCode: 500,
    statusMessage: 'Failed to load about page'
  })
}

useSeoMeta({
  title: 'About',
  description: 'How The Seven Sages of Rome treats gender as a spectrum, and what this multilingual, transcultural story cycle shows about premodern literary history.'
})
</script>

<template>
  <div class="mx-auto max-w-(--breakpoint-2xl) px-4 pt-4 pb-[clamp(6rem,10vw,12rem)] text-primary-900 md:px-8">
    <h1 class="mt-[clamp(2.5rem,5vw,6rem)] mb-[clamp(2.5rem,4vw,5rem)] text-[clamp(2.75rem,5.3vw,6rem)] leading-[0.97] font-normal tracking-[-0.02em]">
      About
    </h1>

    <section
      v-for="section in sections"
      :id="section.anchor"
      :key="section.anchor"
      class="grid scroll-mt-24 grid-cols-1 gap-y-6 border-t border-primary-900/20 py-[clamp(2.5rem,5vw,6rem)] md:grid-cols-12 md:gap-x-8"
    >
      <h2 class="text-[clamp(2.25rem,4vw,4.5rem)] leading-[1] font-normal tracking-[-0.03em] md:col-span-4">
        {{ section.Heading }}
      </h2>
      <div
        class="rich-text max-w-[65ch] leading-relaxed sm:text-lg md:col-span-7 md:col-start-5 [&_p+p]:mt-4"
        v-html="section.Content"
      />
    </section>
  </div>
</template>
