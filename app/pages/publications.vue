<script setup lang="ts">
import { readItems, readSingleton } from '@directus/sdk'

const { $directus } = useNuxtApp()
interface IMaterials {
  id?: string
  Material: Array<{ Material_id: string | number }>
}

interface IMaterial {
  id?: string | number
  Content: string
  Link: string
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

const material = pageData.value
</script>

<template>
  <div class="bg-[#FCFCFA] py-6 sm:py-8 lg:py-12">
    <div class="mx-auto max-w-(--breakpoint-md) px-4 md:px-8">
      <h1
        class="font-prata mb-4 text-center text-2xl font-bold text-primary-900 sm:text-3xl md:mb-6"
      >
        Publications
      </h1>

      <div v-if="!material.length">
        <p class="mb-4 text-center text-primary-900">
          No publications added yet
        </p>
      </div>
      <div v-else>
        <ul class="mb-6 list-inside list-disc text-primary-800 sm:text-lg md:mb-8">
          <li
            v-for="item in material"
            :key="item.id"
          >
            <a
              :href="item.Link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ item.Content }}<BaseExternalMark />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(a) {
  color: var(--color-link);
}
</style>
