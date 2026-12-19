export interface CurrentCompetition {
  id: string
  name: string
  platform: string
  category: string
  difficulty: '入门' | '中等' | '进阶'
  deadline: string
  deadlineDate: string
  url: string
  note: string
}

export interface CompetitionResponse {
  updatedAt: string | null
  competitions: CurrentCompetition[]
}

const BASE = import.meta.env.SSR
  ? `${(import.meta.env.VITE_SSG_API_BASE as string) || ''}/api`
  : '/api'

export async function fetchCurrentCompetitions(): Promise<CompetitionResponse> {
  const response = await fetch(`${BASE}/competitions`)
  if (!response.ok) throw new Error(`获取竞赛列表失败：${response.status}`)
  return response.json() as Promise<CompetitionResponse>
}
