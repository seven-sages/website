<script setup lang="ts">
import { readSingleton } from '@directus/sdk'
import { navLinks } from '~/constants/navigation'

interface FundingData {
  Header: string
  UKRI_light: string
  DFG_light: string
}

interface FooterColumn {
  heading: string
  links: Array<{ name: string, link: string, external?: boolean }>
}

const { $directus } = useNuxtApp()
const { getAssetUrl: img } = useDirectusAssetUrl()

const { data: funding } = await useAsyncData('footer:funding', async () => {
  try {
    return await $directus.request(
      readSingleton('Funding', { fields: ['Header', 'UKRI_light', 'DFG_light'] })
    ) as FundingData
  } catch (error) {
    if (import.meta.server) {
      console.error('[footer] Funding request failed', error)
    }
    return null
  }
})

const funders = computed(() => {
  if (!funding.value) return []
  return [
    { src: img(funding.value.UKRI_light, { format: 'webp', quality: 60 }), alt: 'UK Research and Innovation (UKRI)' },
    { src: img(funding.value.DFG_light, { format: 'webp', quality: 60 }), alt: 'Deutsche Forschungsgemeinschaft (DFG)' }
  ].filter(funder => funder.src)
})

const columns: FooterColumn[] = [
  {
    heading: 'Site',
    links: navLinks
  },
  {
    heading: 'Get in touch',
    links: [
      { name: 'Contact', link: '/contact' },
      { name: 'X', link: 'https://x.com/7SagesResearch', external: true }
    ]
  }
]
</script>

<template>
  <div
    class="bg-[#FCFCFA] pt-[clamp(3rem,7vw,9rem)]"
    data-scroll-reveal-ignore
  >
    <footer class="bg-[#EBE8E0] text-xs tracking-[0.12em] text-primary-900 uppercase">
      <div class="mx-auto max-w-(--breakpoint-2xl) px-8 py-[clamp(1.5rem,2.5vw,2.5rem)]">
        <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
          <nav
            v-for="(column, index) in columns"
            :key="column.heading"
            :aria-label="column.heading"
            :class="{ 'md:col-start-3': index === 0 }"
          >
            <ul class="flex flex-col gap-2">
              <li
                v-for="link in column.links"
                :key="link.name"
              >
                <NuxtLink
                  :to="link.link"
                  :target="link.external ? '_blank' : undefined"
                  class="underline-offset-4 hover:underline"
                >
                  {{ link.name }}<BaseExternalMark v-if="link.external" />
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>

        <div class="mt-8 flex flex-col gap-8 md:mt-[clamp(1.5rem,3vw,3rem)] md:grid md:grid-cols-4 md:items-end">
          <section
            v-if="funders.length"
            class="flex flex-col gap-4 md:order-3"
            aria-labelledby="footer-funding"
          >
            <h2
              id="footer-funding"
              v-html="funding?.Header"
            />
            <div class="flex flex-wrap items-center gap-x-8 gap-y-4">
              <img
                v-for="funder in funders"
                :key="funder.alt"
                :src="funder.src ?? undefined"
                :alt="funder.alt"
                loading="lazy"
                class="h-[clamp(2rem,2.5vw,2.75rem)] w-auto"
              >
            </div>
          </section>

          <NuxtLink
            to="/"
            aria-label="The Seven Sages of Rome, home"
            class="w-fit md:order-1 md:col-span-2"
          >
            <LayoutProjectLogo class="h-20 w-auto md:h-[clamp(5rem,8vw,8rem)]" />
          </NuxtLink>

          <div class="flex flex-wrap gap-x-8 gap-y-2 md:order-2">
            <NuxtLink
              to="/imprint"
              class="underline-offset-4 hover:underline"
            >
              Imprint
            </NuxtLink>
            <span class="text-primary-600">© 2023–present Seven Sages of Rome</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
