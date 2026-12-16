<script setup lang="ts">
import type { IStudentAssistant } from '~/pages/team.vue'

defineProps<{
  student: IStudentAssistant
}>()
</script>

<template>
  <li><b>{{ student.Name.trim() }}</b>, {{ student.Affiliation.trim() }}, {{ student.Role }}</li>
</template>
