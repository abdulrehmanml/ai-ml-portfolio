
export type Project = {
  inquirySubject?: string
  slug: string
  title: string
  searchTitle?: string
  searchDescription: string
  category: string
  description: string
  problem: string
  solution: string
  outcome?: {
    verified: boolean
    headline: string
    headlineAccent: string
    summary: string
  }
  workflow: string[]
  technologies: string[]
  keyWork: string[]
  image: string
  previewCaption: string
  href: string
  githubUrl: string
  liveDemoUrl?: string
  documentationUrl?: string
  projectLinksDescription: string
}
