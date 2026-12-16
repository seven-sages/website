import { readItems, readSingleton } from '@directus/sdk'
import type { IPerson, IStudentAssistant, ITeamMember } from '~/types/team'

interface ITeam {
  Team_Member_Title: string
  Team_Members: Array<{ Person_id: number }>
  Advisory_Board_Members_Title: string
  Advisory_Board_Members: Array<{ Person_id: number }>
  Former_Members_Title: string
}

/**
 * Loads everyone on the team page. The team page and the profile pages share
 * the result, so opening a profile from the team page needs no new request.
 */
export function useTeam() {
  const { $directus } = useNuxtApp()

  return useAsyncData('team', async () => {
    const team = (await $directus.request(
      readSingleton('Team', {
        fields: [
          'Team_Member_Title',
          'Advisory_Board_Members_Title',
          'Former_Members_Title',
          'Team_Members.Person_id',
          'Advisory_Board_Members.Person_id'
        ]
      })
    )) as ITeam

    const memberIds = team.Team_Members.map(entry => entry.Person_id)
    const boardIds = team.Advisory_Board_Members.map(entry => entry.Person_id)
    const ids = [...memberIds, ...boardIds]

    const [people, studentAssistants] = await Promise.all([
      ids.length
        ? ($directus.request(
            readItems('Person', { filter: { id: { _in: ids } }, limit: -1 })
          ) as Promise<IPerson[]>)
        : Promise.resolve([] as IPerson[]),
      $directus.request(readItems('Student_Assistant', { limit: -1 })) as Promise<IStudentAssistant[]>
    ])

    const peopleById = new Map(people.map(person => [person.id, person]))

    // Keeps the order editors set on the Team page in Directus.
    const toMembers = (personIds: number[]) =>
      personIds
        .map(id => peopleById.get(id))
        .filter((person): person is IPerson => Boolean(person))
        .map((person): ITeamMember => ({
          ...person,
          Name: person.Name.trim(),
          Tagline: person.Tagline?.trim(),
          slug: personSlug(person.Name)
        }))

    const members = toMembers(memberIds)
    const board = toMembers(boardIds)

    return {
      titles: {
        members: team.Team_Member_Title,
        board: team.Advisory_Board_Members_Title,
        former: team.Former_Members_Title
      },
      members: members.filter(person => person.Active),
      board: board.filter(person => person.Active),
      formerMembers: members.filter(person => !person.Active),
      formerBoard: board.filter(person => !person.Active),
      studentAssistants,
      everyone: [...members, ...board]
    }
  })
}
