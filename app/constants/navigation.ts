export interface NavLink {
  link: string
  name: string
  external?: boolean
}

export const navLinks: NavLink[] = [
  {
    link: '/about',
    name: 'About'
  },
  {
    link: '/team',
    name: 'Team'
  },
  {
    link: '/publications',
    name: 'Publications'
  },
  {
    link: '/database',
    name: 'Database'
  },
  {
    link: 'https://edition.seven-sages-of-rome.org/',
    name: 'Edition',
    external: true
  }
]
