<script setup lang="ts">
import { readItems, readSingleton } from '@directus/sdk'

const { $directus } = useNuxtApp()
interface IMaterials {
  id?: string
  Material: Array<{ Material_id: string | number }>
}

// Title, Authors, Type, Year and Published_in are optional split-out fields.
// Until an entry has a Title, its full citation in Content is shown instead.
interface IMaterial {
  id?: string | number
  Content?: string | null
  Link?: string | null
  Title?: string | null
  Authors?: string | null
  Type?: string | null
  Year?: string | number | null
  Published_in?: string | null
}

const { data: pageData } = await useAsyncData('page:publications', async () => {
  const materials = (await $directus.request(
    readSingleton('Materials', {
      fields: ['Material.Material_id']
    })
  )) as IMaterials

  const materialIds = materials.Material.map(entry => entry.Material_id)
  let material: IMaterial[] = []

  if (materialIds.length) {
    const fetchedMaterials = (await $directus.request(
      readItems('Material', {
        filter: {
          id: {
            _in: materialIds
          }
        }
      })
    )) as IMaterial[]

    const materialsById = new Map(
      fetchedMaterials.map(item => [String(item.id), item])
    )

    material = materialIds
      .map(id => materialsById.get(String(id)))
      .filter((item): item is IMaterial => Boolean(item))
  }

  return material
})

if (!pageData.value) {
  throw createError({
    statusCode: 500,
    statusMessage: 'Failed to load publications page'
  })
}

const clean = (value?: string | number | null) =>
  String(value ?? '').replace(/\s+/g, ' ').trim()

// Without a Year field, the last four-digit year in the citation stands in.
const yearOf = (item: IMaterial) =>
  clean(item.Year) || clean(item.Content).match(/\b(1[5-9]|20)\d{2}\b/g)?.at(-1) || ''

const publications = pageData.value.map(item => ({
  id: item.id,
  type: clean(item.Type),
  year: yearOf(item),
  authors: clean(item.Authors),
  title: clean(item.Title),
  details: clean(item.Published_in),
  citation: clean(item.Content),
  link: clean(item.Link)
}))

const types = [...new Set(publications.map(item => item.type).filter(Boolean))]
  .sort((a, b) => a.localeCompare(b))

// No type selected shows every publication.
const selectedTypes = ref<string[]>([])
const newestFirst = ref(true)

const toggleType = (type: string) => {
  selectedTypes.value = selectedTypes.value.includes(type)
    ? selectedTypes.value.filter(selected => selected !== type)
    : [...selectedTypes.value, type]
}

// Sorts by year; entries from the same year keep their order from the CMS,
// and entries without a year come last.
const visiblePublications = computed(() => {
  const filtered = selectedTypes.value.length
    ? publications.filter(item => selectedTypes.value.includes(item.type))
    : publications

  return [...filtered].sort((a, b) => {
    if (!a.year || !b.year) {
      return Number(!a.year) - Number(!b.year)
    }

    return newestFirst.value ? Number(b.year) - Number(a.year) : Number(a.year) - Number(b.year)
  })
})

useSeoMeta({
  title: 'Publications',
  description: 'Publications and research materials on The Seven Sages of Rome, listed by type and year.'
})
</script>

<template>
  <div class="mx-auto max-w-(--breakpoint-2xl) px-4 pt-4 pb-[clamp(6rem,10vw,12rem)] text-primary-900 md:px-8">
    <h1 class="mt-[clamp(2.5rem,5vw,6rem)] mb-[clamp(2rem,2.5vw,4rem)] text-[clamp(2.75rem,5.3vw,6rem)] leading-[0.97] font-normal tracking-[-0.02em]">
      Publications
    </h1>

    <p
      v-if="!publications.length"
      class="text-neutral-700"
    >
      No publications added yet.
    </p>

    <template v-else>
      <div class="mb-[clamp(1rem,1.5vw,2rem)] flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div
          v-if="types.length"
          role="group"
          aria-label="Filter by type"
          class="flex flex-wrap gap-2"
        >
          <button
            v-for="type in types"
            :key="type"
            type="button"
            class="tag"
            :aria-pressed="selectedTypes.includes(type)"
            @click="toggleType(type)"
          >
            {{ type }}
          </button>
        </div>

        <button
          type="button"
          class="tag ml-auto"
          :aria-label="newestFirst ? 'Sorted newest first. Sort oldest first' : 'Sorted oldest first. Sort newest first'"
          @click="newestFirst = !newestFirst"
        >
          {{ newestFirst ? 'Newest first ↓' : 'Oldest first ↑' }}
        </button>
      </div>

      <p
        class="sr-only"
        aria-live="polite"
      >
        {{ visiblePublications.length }} {{ visiblePublications.length === 1 ? 'publication' : 'publications' }}
      </p>

      <ul class="divide-y divide-neutral-300 border-y border-neutral-900">
        <li
          v-for="item in visiblePublications"
          :key="item.id"
        >
          <component
            :is="item.link ? 'a' : 'div'"
            :href="item.link || undefined"
            :target="item.link ? '_blank' : undefined"
            :rel="item.link ? 'noopener noreferrer' : undefined"
            class="publication grid grid-cols-1 gap-x-[clamp(2rem,5vw,7rem)] gap-y-2 py-[clamp(1.25rem,2vw,2.5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,4fr)_auto]"
          >
            <p
              class="flex gap-x-3 text-xs tracking-[0.06em] text-neutral-700 uppercase md:flex-col md:gap-y-1 md:pt-1"
              :class="{ 'max-md:hidden': !item.type && !item.year }"
            >
              <span v-if="item.type">{{ item.type }}</span>
              <span v-if="item.year">{{ item.year }}</span>
            </p>

            <div class="max-w-[60rem]">
              <p
                v-if="item.title && item.authors"
                class="mb-2 text-sm text-neutral-700"
              >
                {{ item.authors }}
              </p>
              <h2
                v-if="item.title"
                class="publication__title text-[clamp(1.5rem,2.3vw,2.6rem)] leading-[1.1] font-normal tracking-[-0.025em]"
              >
                {{ item.title }}
              </h2>
              <p
                v-if="item.title && item.details"
                class="mt-3 leading-snug text-neutral-800"
              >
                {{ item.details }}
              </p>
              <p
                v-if="!item.title"
                class="publication__title text-[clamp(1.1rem,1.45vw,1.6rem)] leading-snug tracking-[-0.015em]"
              >
                {{ item.citation }}
              </p>
            </div>

            <span
              v-if="item.link"
              class="publication__arrow hidden text-[clamp(1.25rem,1.8vw,2rem)] leading-none md:block"
              aria-hidden="true"
            >↗</span>
            <span
              v-if="item.link"
              class="sr-only"
            >(opens in a new tab)</span>
          </component>
        </li>
      </ul>

      <p
        v-if="!visiblePublications.length"
        class="mt-6 text-neutral-700"
      >
        No publications of this type.
      </p>
    </template>
  </div>
</template>

<style scoped>
.tag {
  border: 1px solid currentColor;
  border-radius: 0.3em;
  padding: 0.25em 0.7em;
  font-size: 0.8125rem;
  line-height: 1.4;
  transition:
    background-color 200ms ease-out,
    color 200ms ease-out;
}

.tag[aria-pressed="true"] {
  background-color: var(--color-text);
  color: var(--color-bg);
}

.tag:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.publication__title {
  text-decoration-line: underline;
  text-decoration-color: transparent;
  text-decoration-thickness: max(1px, 0.05em);
  text-underline-offset: 0.15em;
  transition: text-decoration-color 200ms ease-out;
}

a.publication:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

a.publication:focus-visible .publication__title {
  text-decoration-color: currentColor;
}

/* The arrow appears with hover or keyboard focus; on screens without hover
   it stays visible so rows still read as links. */
@media (hover: hover) {
  .publication__arrow {
    opacity: 0;
    transform: translate(-0.15em, 0.15em);
    transition:
      opacity 200ms ease-out,
      transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  a.publication:is(:hover, :focus-visible) .publication__arrow {
    opacity: 1;
    transform: none;
  }

  .tag:hover {
    background-color: var(--color-neutral-100);
  }

  .tag[aria-pressed="true"]:hover {
    background-color: var(--color-neutral-800);
  }

  a.publication:hover .publication__title {
    text-decoration-color: currentColor;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tag,
  .publication__title,
  .publication__arrow {
    transition: none;
  }
}
</style>
