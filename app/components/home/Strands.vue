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
  Image: {
    id: string
    description: string | null
  } | null
}

defineProps<{
  strandPage: StrandsPage
  strands: Strand[]
}>()
</script>

<template>
  <section class="space-y-[clamp(4rem,7vw,8rem)] px-4 py-[clamp(2.5rem,8vw,10rem)] md:px-8">
    <header class="grid gap-y-[clamp(1.25rem,2vw,2rem)] text-primary-900 md:grid-cols-[34%_minmax(0,1fr)]">
      <h2 class="text-[clamp(1.75rem,3vw,3.5rem)] leading-[1.1] md:pe-[clamp(1.5rem,2.5vw,3rem)]">
        {{ strandPage.Header }}
      </h2>
      <HomeStatement
        v-if="strandPage.Tagline"
        :text="strandPage.Tagline"
        class="text-[clamp(1.5rem,2.6vw,3.75rem)] leading-[1.2] font-light tracking-[-0.02em] text-pretty"
      />
    </header>
    <div class="space-y-[clamp(5rem,9vw,10rem)]">
      <HomeStrandCard
        v-for="(strand, index) in strands"
        :key="strand.id"
        :header="strand.Header"
        :content="strand.Content"
        :link="strand.Link"
        :position="index"
        :img="img(strand.Image?.id, { format: 'webp', quality: 80 }) ?? undefined"
        :caption="strand.Image?.description ?? undefined"
      />
    </div>
  </section>
</template>
