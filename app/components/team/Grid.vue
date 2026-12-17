<script setup lang="ts">
import type { ITeamMember } from '~/types/team'

defineProps<{
  title: string
  people: ITeamMember[]
  /** Sets the heading as a subsection of a larger group. */
  small?: boolean
}>()
</script>

<template>
  <section v-if="people.length">
    <component
      :is="small ? 'h3' : 'h2'"
      :class="small
        ? 'mb-3 text-[clamp(1.15rem,1.6vw,1.75rem)] leading-tight font-medium tracking-[-0.03em]'
        : 'mb-4 text-[clamp(1.6rem,2.7vw,3rem)] leading-none font-normal tracking-[-0.04em]'"
    >
      {{ title }}
    </component>
    <div class="grid grid-cols-2 gap-x-4 gap-y-10 border-t border-primary-900 pt-5 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14">
      <TeamCard
        v-for="person in people"
        :key="person.id"
        :person="person"
        :heading-level="small ? 'h4' : 'h3'"
      />
    </div>
  </section>
</template>
