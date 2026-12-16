<script setup lang="ts">
const { getAssetUrl: img } = useDirectusAssetUrl()
interface StrandsPage {
  id?: string
  Header: string
  Tagline: string
}

interface Strand {
  id?: string | number
  Header: string
  Content: string
  Link: string
  Image: string
}

defineProps<{
  strandPage: StrandsPage
  strands: Strand[]
}>()
</script>

<template>
  <section class="space-y-12 px-4 md:px-8 xl:px-24">
    <header class="text-center">
      <h2 class="font-prata text-2xl font-bold text-primary-900 sm:text-5xl">
        {{ strandPage.Header }}
      </h2>

      <p class="mx-auto mt-4 max-w-5xl text-xl text-primary-900">
        {{ strandPage.Tagline }}
      </p>
    </header>
    <div class="space-y-8 md:space-y-4">
      <HomeStrandCard
        v-for="(strand, index) in strands"
        :key="strand.id"
        :header="strand.Header"
        :content="strand.Content"
        :link="strand.Link"
        :position="index"
        :img="img(strand.Image, { format: 'webp', quality: 50 }) ?? undefined"
      />
    </div>
  </section>
</template>
