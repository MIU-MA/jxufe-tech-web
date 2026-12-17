import { onMounted, onUnmounted, reactive } from 'vue'
import type { MemberProject } from '../data/memberProjects'

type StarCounts = Record<string, number>
type Snapshot = { time: number; counts: StarCounts }
const cache = new Map<string, Snapshot>()
const cacheLifetime = 30 * 60 * 1000
const cacheKey = (owner: string) => `projects:stars:v1:${owner}`

function readSnapshot(owner: string) {
  if (cache.has(owner)) return cache.get(owner)
  try {
    const raw = localStorage.getItem(cacheKey(owner))
    if (!raw) return
    const snapshot: Snapshot = JSON.parse(raw)
    if (!Number.isSafeInteger(snapshot.time) || snapshot.time > Date.now()) return
    if (!Object.entries(snapshot.counts).every(([key, n]) =>
      key.startsWith(owner + '/') && Number.isSafeInteger(n) && n >= 0
    )) return
    cache.set(owner, snapshot)
    return snapshot
  } catch {
    return undefined
  }
}

// One public request per owner, independent of how often a slide is repeated.
export async function fetchOwnerStars(owner: string, signal: AbortSignal): Promise<StarCounts> {
  const cached = readSnapshot(owner)
  if (cached && Date.now() - cached.time < cacheLifetime) return cached.counts

  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(owner)}/repos?per_page=100`, { signal })
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`)

  const repos = await response.json()
  const counts: StarCounts = {}
  for (const repo of repos) {
    const stars = repo?.stargazers_count
    if (typeof repo?.full_name === 'string' && repo.full_name.startsWith(owner + '/') && Number.isSafeInteger(stars) && stars >= 0) {
      counts[repo.full_name] = stars
    }
  }
  const snapshot = { time: Date.now(), counts }
  cache.set(owner, snapshot)
  try {
    localStorage.setItem(cacheKey(owner), JSON.stringify(snapshot))
  } catch {
    // Keep the in-memory copy if browser storage is disabled or full.
  }
  return counts
}

export function useProjectStars(projects: MemberProject[]) {
  const counts = reactive<StarCounts>({})
  let controller: AbortController | undefined
  let timeout: number

  onMounted(() => {
    controller = new AbortController()
    const { signal } = controller
    timeout = window.setTimeout(() => controller?.abort(), 6000)
    for (const owner of new Set(projects.map(project => project.owner))) {
      fetchOwnerStars(owner, signal)
        .then(result => Object.assign(counts, result))
        .catch(() => {
          // Prefer the last successful response over the bundled fallback when offline.
          const cached = cache.get(owner)
          if (cached) Object.assign(counts, cached.counts)
        })
    }
  })

  onUnmounted(() => {
    controller?.abort()
    window.clearTimeout(timeout)
  })

  return (project: MemberProject) => counts[`${project.owner}/${project.repo}`]
}
