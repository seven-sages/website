<script setup lang="ts">
import type { ITeamMember } from '~/types/team'

const props = defineProps<{
  person: ITeamMember
  /** Heading level of the name, one below the heading of its group. */
  headingLevel?: 'h3' | 'h4'
}>()

const { getAssetUrl: img } = useDirectusAssetUrl()

const portrait = computed(() => img(props.person.Image, { width: 800, format: 'webp', quality: 75 }))
</script>

<template>
  <article class="group relative min-w-0 text-primary-900">
    <NuxtLink
      :to="`/team/${person.slug}`"
      :aria-label="person.Name"
      class="absolute inset-0 z-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-900"
    />
    <div class="grid aspect-square place-items-center overflow-hidden bg-primary-100">
      <img
        v-if="portrait"
        :src="portrait"
        alt=""
        loading="lazy"
        decoding="async"
        class="aspect-square w-full object-cover object-[50%_25%] transition-transform duration-500 ease-out group-focus-within:scale-[1.03] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      >
      <span
        v-else
        aria-hidden="true"
        class="font-prata text-[clamp(2rem,4vw,4rem)] text-primary-700"
      >{{ personInitials(person.Name) }}</span>
    </div>
    <div class="pt-3">
      <component
        :is="headingLevel ?? 'h3'"
        class="text-[clamp(1rem,1.15vw,1.25rem)] leading-tight font-medium tracking-[-0.025em]"
      >
        {{ person.Name }}
      </component>
      <p
        v-if="person.Tagline"
        class="mt-1 text-[clamp(0.9rem,1vw,1.05rem)] leading-tight tracking-[-0.015em] text-primary-800"
      >
        {{ person.Tagline }}
      </p>
    </div>
  </article>
</template>
