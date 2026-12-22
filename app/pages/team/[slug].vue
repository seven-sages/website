<script setup lang="ts">
const route = useRoute()
const slug = String(route.params.slug)
const { data } = await useTeam()

if (!data.value) {
  throw createError({
    statusCode: 500,
    statusMessage: 'Failed to load team member'
  })
}

const person = data.value.everyone.find(member => member.slug === slug)

if (!person) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Team member not found',
    fatal: true
  })
}

const { getAssetUrl: img } = useDirectusAssetUrl()
const portrait = img(person.Image, { width: 960, format: 'webp', quality: 75 })

function linkDisplay(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

const links: Array<{ label: string, href: string, display: string, external?: boolean }> = []

if (person.Mail_Address) {
  links.push({ label: 'Email', href: `mailto:${person.Mail_Address}`, display: person.Mail_Address })
}

if (person.Twitter_Account) {
  links.push({ label: 'X / Twitter', href: person.Twitter_Account, display: linkDisplay(person.Twitter_Account), external: true })
}

const description = metaDescription(
  [person.Tagline && `${person.Name}, ${person.Tagline}.`, person.Description].filter(Boolean).join(' ')
)
// A wide crop of a portrait cuts through the face, so the card shows a
// square one instead of the default wide image.
const socialImage = img(person.Image, { width: 800, height: 800, fit: 'cover', format: 'jpg', quality: 80 })

useSeoMeta({
  title: person.Name,
  description,
  ogType: 'profile',
  ...(socialImage && {
    ogImage: { url: socialImage, width: 800, height: 800, type: 'image/jpeg', alt: person.Name },
    twitterCard: 'summary'
  })
})

const site = useSiteConfig()

useSchemaOrg([
  definePerson({
    '@id': `#/schema/person/${person.slug}`,
    'name': person.Name,
    'description': plainText(person.Description) || undefined,
    'jobTitle': person.Tagline || undefined,
    'image': portrait ?? undefined,
    'sameAs': person.Twitter_Account ? [person.Twitter_Account] : undefined,
    // The site's Organization node, set as schemaOrg.identity in nuxt.config.ts.
    'memberOf': { '@id': `${site.url}/#identity` }
  }),
  defineWebPage({
    '@type': 'ProfilePage',
    'mainEntity': { '@id': `#/schema/person/${person.slug}` }
  })
])
</script>

<template>
  <article class="mx-auto max-w-(--breakpoint-2xl) px-4 pt-4 pb-[clamp(6rem,10vw,12rem)] text-primary-900 md:px-8">
    <header>
      <h1 class="mt-[clamp(2.5rem,5vw,6rem)] text-[clamp(2.75rem,6.5vw,7.5rem)] leading-[1.05] tracking-[-0.03em] text-balance">
        {{ person.Name }}
      </h1>
      <p
        v-if="person.Tagline"
        class="mt-1 text-[clamp(1.35rem,2.8vw,3rem)] leading-[1.1] tracking-[-0.035em]"
      >
        {{ person.Tagline }}
      </p>
      <hr class="mt-2 border-t border-primary-900">
    </header>

    <div class="mt-4 grid grid-cols-1 items-start gap-[clamp(2rem,5vw,7rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,2.7fr)]">
      <figure class="grid aspect-3/4 place-items-center overflow-hidden bg-primary-100">
        <img
          v-if="portrait"
          :src="portrait"
          :alt="person.Name"
          class="aspect-3/4 w-full object-cover object-[50%_25%]"
        >
        <span
          v-else
          aria-hidden="true"
          class="text-[clamp(4rem,10vw,9rem)] text-primary-700"
        >{{ personInitials(person.Name) }}</span>
      </figure>

      <div class="min-w-0">
        <p
          v-if="person.Description"
          class="max-w-[60ch] text-[clamp(1.05rem,1.35vw,1.5rem)] leading-[1.35] tracking-[-0.015em] whitespace-pre-line text-pretty"
        >
          {{ person.Description.trim() }}
        </p>
        <dl
          v-if="links.length"
          class="mt-[clamp(2rem,4vw,4rem)] grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2"
        >
          <div
            v-for="link in links"
            :key="link.label"
          >
            <dt class="text-[clamp(0.95rem,1.2vw,1.25rem)] leading-tight text-primary-700">
              {{ link.label }}
            </dt>
            <dd class="mt-1.5">
              <a
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener noreferrer' : undefined"
                class="border-b border-current text-[clamp(1rem,1.3vw,1.25rem)] leading-tight [overflow-wrap:anywhere] hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-4"
              >{{ link.display }}<BaseExternalMark v-if="link.external" /></a>
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <BaseUnderlineLink
      to="/team"
      back
      class="mt-[clamp(3rem,5vw,6rem)] text-[clamp(1.05rem,1.3vw,1.6rem)]"
    >
      Back to team
    </BaseUnderlineLink>
  </article>
</template>
