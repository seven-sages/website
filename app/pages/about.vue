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
</script>

<template>
  <div class="bg-[#FCFCFA] py-6 sm:py-8 lg:py-12">
    <div class="mx-auto max-w-(--breakpoint-md) px-4 md:px-8">
      <h1
        class="font-prata mb-8 text-center text-2xl font-bold text-primary-900 sm:text-3xl md:mb-12"
      >
        About
      </h1>
      <section
        v-for="section in sections"
        :id="section.anchor"
        :key="section.anchor"
        class="mb-10 scroll-mt-24 md:mb-14"
      >
        <h2 class="font-prata mb-4 text-xl font-bold text-primary-900 sm:text-2xl md:mb-6">
          {{ section.Heading }}
        </h2>
        <div
          class="rich-text text-justify text-primary-900 sm:text-lg"
          v-html="section.Content"
        />
      </section>
    </div>
  </div>
</template>
