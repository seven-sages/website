<script setup lang="ts">
import { readItems, readSingleton } from '@directus/sdk'

const { $directus } = useNuxtApp()

interface HeroData {
  id?: string | number
  Header: string
  Tagline: string
  Image: {
    id: string
    title: string | null
    description: string | null
  } | null
}

interface StrandsPage {
  id?: string
  Header: string
  Tagline: string
  Strands: Array<string | number>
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

async function requestWithRetry<T>(run: () => Promise<T>, label: string): Promise<T> {
  const maxAttempts = import.meta.server ? 2 : 1
  let lastError: unknown

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await run()
    } catch (error) {
      lastError = error

      if (import.meta.server) {
        console.error(`[homepage] ${label} request failed (attempt ${attempt}/${maxAttempts})`, error)
      }

      if (attempt < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 150))
      }
    }
  }

  throw lastError
}

const fallbackStrandsPage = {
  Header: 'Main Strands',
  Tagline: ''
}

async function requestSection<T>(label: string, run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await requestWithRetry(run, label)
  } catch (error) {
    if (import.meta.server) {
      console.error(`[homepage] Using fallback for ${label}`, error)
    }
    return fallback
  }
}

const { data: pageData } = await useAsyncData('page:index', async () => {
  try {
    const [hero, strandPage] = await Promise.all([
      requestSection(
        'Hero',
        () => $directus.request(readSingleton('Hero', { fields: ['id', 'Header', 'Tagline', 'Image.id', 'Image.title', 'Image.description'] })) as Promise<HeroData>,
        null as HeroData | null
      ),
      requestSection(
        'Strands',
        () => $directus.request(readSingleton('Strands', { fields: ['id', 'Header', 'Tagline', 'Strands'] })) as Promise<StrandsPage>,
        { id: undefined, Header: fallbackStrandsPage.Header, Tagline: fallbackStrandsPage.Tagline, Strands: [] } as StrandsPage
      )
    ])

    const strandIds = strandPage.Strands ?? []
    let strands: Strand[] = []

    if (strandIds.length) {
      const fetchedStrands = await requestSection(
        'Strand',
        () =>
          $directus.request(
            readItems('Strand', {
              fields: ['id', 'Header', 'Content', 'Link', 'Image.id', 'Image.description'],
              filter: {
                id: {
                  _in: strandIds
                }
              }
            })
          ) as Promise<Strand[]>,
        []
      )

      const strandsById = new Map(
        fetchedStrands.map(strand => [String(strand.id), strand])
      )

      strands = strandIds
        .map(id => strandsById.get(String(id)))
        .filter((strand): strand is Strand => Boolean(strand))
    }

    return {
      hero,
      strandPage: {
        Header: strandPage.Header || fallbackStrandsPage.Header,
        Tagline: strandPage.Tagline || fallbackStrandsPage.Tagline
      },
      strands
    }
  } catch (error) {
    if (import.meta.server) {
      console.error('[homepage] Unexpected fatal error, rendering fallbacks', error)
    }

    return {
      hero: null,
      strandPage: fallbackStrandsPage,
      strands: [] as Strand[]
    }
  }
})

if (!pageData.value) {
  throw createError({ statusCode: 500, statusMessage: 'Failed to load homepage content' })
}

const { hero, strandPage, strands } = pageData.value

const site = useSiteConfig()
const { getAssetUrl } = useDirectusAssetUrl()
// The hero image, cropped to the 1200×630 that social cards show. Without
// one, the default image in public/og-image.png stays.
const heroImage = hero?.Image
const socialImage = heroImage
  ? getAssetUrl(heroImage.id, { width: 1200, height: 630, fit: 'cover', format: 'jpg', quality: 80 })
  : null

useSeoMeta({
  title: site.name,
  titleTemplate: '%s',
  description: metaDescription(hero?.Tagline) ?? site.description,
  ...(socialImage && {
    ogImage: {
      url: socialImage,
      width: 1200,
      height: 630,
      type: 'image/jpeg',
      alt: heroImage?.title || plainText(heroImage?.description) || site.name
    }
  })
})

definePageMeta({
  layout: 'landing-page'
})
</script>

<template>
  <div class="grid grid-cols-1 justify-center gap-y-[clamp(4rem,7vw,9rem)]">
    <HomeHero :hero="hero" />
    <HomeStrands
      :strand-page="strandPage"
      :strands="strands"
    />
  </div>
</template>
