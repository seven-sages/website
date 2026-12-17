<script setup lang="ts">
const { data } = await useTeam()

if (!data.value) {
  throw createError({
    statusCode: 500,
    statusMessage: 'Failed to load team page'
  })
}

const team = data.value

useSeoMeta({
  title: 'Team',
  description: 'The researchers, advisory board and student assistants of The Seven Sages of Rome project.'
})
</script>

<template>
  <div class="mx-auto max-w-(--breakpoint-2xl) px-4 pt-4 pb-[clamp(6rem,10vw,12rem)] text-primary-900 md:px-8">
    <h1 class="mt-[clamp(2.5rem,5vw,6rem)] mb-[clamp(2rem,2.5vw,4rem)] text-[clamp(2.75rem,5.3vw,6rem)] leading-[0.97] font-normal tracking-[-0.02em]">
      Team
    </h1>

    <div class="space-y-[clamp(4rem,7vw,9rem)]">
      <TeamGrid
        :title="team.titles.members"
        :people="team.members"
      />
      <TeamGrid
        :title="team.titles.board"
        :people="team.board"
      />
      <TeamStudentAssistants :students="team.studentAssistants" />
      <section
        v-if="team.formerMembers.length || team.formerBoard.length"
        class="space-y-[clamp(2rem,3vw,3.5rem)]"
      >
        <h2 class="text-[clamp(1.6rem,2.7vw,3rem)] leading-none font-normal tracking-[-0.04em]">
          {{ team.titles.former }}
        </h2>
        <TeamGrid
          title="Former Team Members"
          :people="team.formerMembers"
          small
        />
        <TeamGrid
          title="Former Advisory Board Members"
          :people="team.formerBoard"
          small
        />
      </section>
    </div>
  </div>
</template>
