<script setup lang="ts">
useSeoMeta({
  title: 'Contact',
  description: 'Get in touch with The Seven Sages of Rome project. We welcome researchers, creatives, artists, writers and anyone interested in the story cycle.'
})
</script>

<template>
  <div class="bg-[#FCFCFA] py-[clamp(3rem,6vw,8rem)]">
    <div class="mx-auto max-w-(--breakpoint-md) px-4 md:px-8">
      <h1
        class="mb-4 text-center text-2xl font-bold text-primary-900 sm:text-3xl md:mb-6"
      >
        Contact
      </h1>

      <p class="mb-6 text-primary-800 sm:text-lg md:mb-8">
        For press and urgent matters, contact us through our individual
        university email addresses or Twitter accounts for a speedy response.
        You can find our profiles
        <NuxtLink
          class="text-[var(--color-link)]"
          to="/team"
        >here</NuxtLink>.
      </p>
      <p class="mb-6 text-primary-800 sm:text-lg md:mb-8">
        For all other enquiries, please complete the form below. We would love
        to hear from other researchers, creatives, artists, writers and members
        of the public interested in the textual tradition of the Seven Sages of
        Rome and its many relations.
      </p>
    </div>
  </div>
</template>
