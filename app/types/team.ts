export interface IPerson {
  id: number
  Name: string
  Tagline?: string | null
  Description?: string | null
  Image?: string | null
  Twitter_Account?: string | null
  Mail_Address?: string | null
  Active?: boolean | null
}

/** A person as listed on the team page, with the slug of their profile page. */
export interface ITeamMember extends IPerson {
  slug: string
}

export interface IStudentAssistant {
  id: number
  Name: string
  Role?: string | null
  Affiliation?: string | null
  Responsibilities?: string | null
}
