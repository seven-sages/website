import { defineSitemapEventHandler } from '#sitemap/server'

interface ITeamRefs {
  Team_Members: Array<{ Person_id: number }>
  Advisory_Board_Members: Array<{ Person_id: number }>
}

interface IPersonEntry {
  id: number
  Name: string
  Image?: string | null
}

// Profile pages under /team/[slug], for everyone the team page links to.
export default defineSitemapEventHandler(async () => {
  const baseUrl = useRuntimeConfig().public.directusUrl.replace(/\/+$/, '')

  const { data: team } = await $fetch<{ data: ITeamRefs }>(`${baseUrl}/items/Team`, {
    query: { fields: 'Team_Members.Person_id,Advisory_Board_Members.Person_id' }
  })

  const ids = [...team.Team_Members, ...team.Advisory_Board_Members].map(entry => entry.Person_id)

  if (!ids.length) {
    return []
  }

  const { data: people } = await $fetch<{ data: IPersonEntry[] }>(`${baseUrl}/items/Person`, {
    query: {
      'fields': 'id,Name,Image',
      'filter[id][_in]': ids.join(','),
      'limit': -1
    }
  })

  return people.map(person => ({
    loc: `/team/${personSlug(person.Name.trim())}`,
    images: person.Image
      ? [{ loc: `${baseUrl}/assets/${person.Image}?width=960&format=webp&quality=75`, title: person.Name.trim() }]
      : undefined
  }))
})
