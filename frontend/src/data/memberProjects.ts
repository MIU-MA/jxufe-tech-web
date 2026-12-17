import associationAvatar from '../assets/github-jxufe-tech.webp'
import lanceashireAvatar from '../assets/github-lanceashire.jpeg'
import miuMaAvatar from '../assets/github-miu-ma.webp'

const association = { owner: 'jxufe-tech', avatar: associationAvatar }
const lanceashire = { owner: 'Lanceashire', avatar: lanceashireAvatar }
const miuMa = { owner: 'MIU-MA', avatar: miuMaAvatar }

export interface MemberProject {
  id: string
  repo: string
  repository: string
  avatar: string
  owner: string
  website?: string
  language: string
  stars: number
}

// Initial Star counts come from GitHub. Refresh them on the client after hydration.
export const memberProjects: MemberProject[] = [
  {
    ...miuMa,
    id: 'resumeGrill',
    repo: 'resume-grill',
    language: 'TypeScript',
    stars: 34,
  },
  {
    ...lanceashire,
    id: 'neuroNotes',
    repo: 'neuro-notes',
    language: 'TypeScript',
    stars: 4,
  },
  {
    ...association,
    id: 'associationWebsite',
    repo: 'jxufe-tech-web',
    website: 'https://www.jxufe-tech.top/',
    language: 'TypeScript',
    stars: 5,
  },
  {
    ...miuMa,
    id: 'taskfoot',
    repo: 'taskfoot',
    language: 'Rust',
    stars: 1,
  },
  {
    ...miuMa,
    id: 'resumeGrillAgent',
    repo: 'resume-grill-agent',
    website: 'https://resume.miuma.top/',
    language: 'TypeScript',
    stars: 1,
  },
  {
    ...lanceashire,
    id: 'garmentAccounting',
    repo: 'garment-accounting',
    language: 'JavaScript',
    stars: 1,
  },
  {
    ...miuMa,
    id: 'miuMa',
    repo: 'MIUMA',
    language: 'Vue',
    stars: 2,
  },
].map(project => ({
  ...project,
  repository: `https://github.com/${project.owner}/${project.repo}`,
}))
