<script setup lang="ts">
import type { IStudentAssistant } from '~/types/team'

defineProps<{
  students: IStudentAssistant[]
}>()
</script>

<template>
  <section v-if="students.length">
    <h2 class="mb-4 text-[clamp(1.6rem,2.7vw,3rem)] leading-none font-medium tracking-[-0.04em]">
      Student Assistants
    </h2>
    <ul class="divide-y divide-primary-200 border-t border-primary-900">
      <li
        v-for="student in students"
        :key="student.id"
        class="grid grid-cols-1 gap-x-[clamp(2rem,5vw,7rem)] gap-y-1 py-[clamp(0.9rem,1.3vw,1.5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,2.7fr)]"
      >
        <div class="leading-tight">
          <p class="text-[clamp(1rem,1.15vw,1.25rem)] font-medium tracking-[-0.025em]">
            {{ student.Name.trim() }}
          </p>
          <p
            v-if="student.Affiliation"
            class="mt-1 text-primary-800"
          >
            {{ student.Affiliation.trim() }}
          </p>
        </div>
        <div class="leading-snug">
          <p v-if="student.Role">
            {{ student.Role.trim() }}
          </p>
          <p
            v-if="student.Responsibilities"
            class="mt-1 text-primary-800"
          >
            {{ student.Responsibilities.trim() }}
          </p>
        </div>
      </li>
    </ul>
  </section>
</template>
