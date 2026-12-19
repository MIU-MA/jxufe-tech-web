<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ArrowUpRight, BarChart3, Bot, Braces, ExternalLink, Trophy } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import {
  competitionKinds,
  competitionPlatforms,
  type CompetitionKind,
} from '../data/competitions'
import { fetchCurrentCompetitions, type CurrentCompetition } from '../api/competitions'

const activeKind = ref<CompetitionKind>('全部')
const kinds = competitionKinds
const platforms = competitionPlatforms
const currentCompetitions = ref<CurrentCompetition[]>([])
const competitionUpdatedAt = ref<string | null>(null)
const competitionLoading = ref(true)
const competitionError = ref(false)

const visiblePlatforms = computed(() =>
  activeKind.value === '全部'
    ? platforms
    : platforms.filter((platform) => platform.kinds.includes(activeKind.value)),
)

async function loadCurrentCompetitions() {
  competitionLoading.value = true
  competitionError.value = false
  try {
    const response = await fetchCurrentCompetitions()
    currentCompetitions.value = response.competitions
    competitionUpdatedAt.value = response.updatedAt
  } catch {
    competitionError.value = true
  } finally {
    competitionLoading.value = false
  }
}

function formatUpdatedAt(value: string | null) {
  if (!value) return '自动同步'
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

onMounted(() => { void loadCurrentCompetitions() })

</script>

<template>
  <main class="relative isolate min-h-[calc(100dvh-68px)] border-b border-border-light">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 bg-bg-alt bg-[image:linear-gradient(to_right,var(--color-border-light)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border-light)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
    />

    <nav
      class="mx-auto flex w-full max-w-[1160px] items-center gap-2 px-4 pt-6 text-xs text-text-muted md:px-6 md:pt-8"
      aria-label="页面路径"
    >
      <RouterLink to="/">首页</RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">竞赛资源</span>
    </nav>

    <section class="mx-auto w-full max-w-[1160px] px-4 pt-8 pb-14 md:px-6 md:pt-12 md:pb-20">
      <div class="max-w-[740px]">
        <p class="mb-3 text-[11px] tracking-[.16em] text-primary">COMPETITIONS / PRACTICE</p>
        <h1 class="m-0 font-display text-[clamp(32px,5vw,56px)] font-semibold leading-[1.15] tracking-[.04em] text-text-heading">
          竞赛资源
        </h1>
        <p class="mt-5 mb-0 text-[15px] leading-[2] text-text-secondary md:text-base">
          把课程之外的时间交给真实问题。这里收集机器学习、数据科学、工程开发和智能体方向的公开竞赛平台，打开官方入口就能查看当前赛题、数据集和提交规则。
        </p>
      </div>

      <div class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-border py-3" role="tablist" aria-label="按方向筛选竞赛平台">
        <span class="mr-2 text-xs tracking-[.12em] text-text-muted">按方向</span>
        <button
          v-for="kind in kinds"
          :key="kind"
          type="button"
          role="tab"
          :aria-selected="activeKind === kind"
          class="relative cursor-pointer border-0 bg-transparent px-0 py-1 text-sm transition-colors"
          :class="activeKind === kind ? 'font-medium text-primary' : 'text-text-secondary hover:text-primary'"
          @click="activeKind = kind"
        >
          {{ kind }}
          <span v-if="activeKind === kind" class="absolute inset-x-0 -bottom-[13px] h-px bg-primary" />
        </button>
      </div>

      <div class="mt-8 grid gap-x-8 gap-y-0 md:grid-cols-2 xl:grid-cols-3">
        <a
          v-for="platform in visiblePlatforms"
          :key="platform.name"
          :href="platform.url"
          target="_blank"
          rel="noreferrer noopener"
          class="group flex min-h-[282px] flex-col border-t border-border py-6 no-underline transition-colors hover:border-primary hover:no-underline"
        >
          <div class="flex items-start justify-between gap-4">
            <span :class="['flex size-11 shrink-0 items-center justify-center text-sm font-semibold tracking-tight', platform.accent]">
              {{ platform.mark }}
            </span>
            <ExternalLink :size="16" class="mt-1 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
          </div>
          <h2 class="mt-5 mb-0 font-display text-[22px] font-semibold leading-tight text-text-heading">{{ platform.name }}</h2>
          <p class="mt-3 mb-0 text-sm leading-[1.9] text-text-secondary">{{ platform.description }}</p>
          <div class="mt-auto flex items-center justify-between gap-3 pt-6 text-xs">
            <span class="text-text-muted">{{ platform.hint }}</span>
            <span class="text-primary transition-transform group-hover:translate-x-1">查看官方入口 →</span>
          </div>
        </a>
      </div>

      <section class="mt-16 border-t border-border pt-8" aria-labelledby="current-competitions">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="mb-2 text-[11px] tracking-[.14em] text-primary">OPEN NOW</p>
            <h2 id="current-competitions" class="m-0 font-display text-[26px] font-semibold text-text-heading">正在进行的比赛</h2>
          </div>
          <p class="m-0 text-xs text-text-muted">{{ competitionLoading ? '正在同步官方列表' : `自动更新 ${formatUpdatedAt(competitionUpdatedAt)}` }} · 难度为协会参考</p>
        </div>

        <div class="mt-5 overflow-hidden border-y border-border">
          <p v-if="competitionLoading" class="m-0 px-0 py-8 text-sm text-text-muted">正在同步 Kaggle 和天池的开放赛题…</p>
          <p v-else-if="competitionError" class="m-0 px-0 py-8 text-sm text-text-muted">暂时无法同步官方列表，请稍后刷新。</p>
          <p v-else-if="currentCompetitions.length === 0" class="m-0 px-0 py-8 text-sm text-text-muted">暂时没有检测到开放赛题。</p>
          <a
            v-for="competition in currentCompetitions"
            :key="competition.name"
            :href="competition.url"
            target="_blank"
            rel="noreferrer noopener"
            class="group grid gap-3 border-b border-border-light px-0 py-5 no-underline last:border-b-0 hover:no-underline md:grid-cols-[minmax(0,1.7fr)_140px_120px_150px_28px] md:items-center md:gap-5"
          >
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 class="m-0 truncate text-[15px] font-medium text-text-heading group-hover:text-primary">{{ competition.name }}</h3>
                <span class="text-xs text-text-muted">{{ competition.platform }}</span>
              </div>
              <p class="mt-1.5 mb-0 truncate text-xs text-text-secondary">{{ competition.note }}</p>
            </div>
            <span class="text-xs text-text-muted">{{ competition.category }}</span>
            <span class="inline-flex w-fit items-center border border-border px-2 py-1 text-[11px] text-primary">{{ competition.difficulty }}</span>
            <span class="text-xs tabular-nums text-text-secondary"><span class="text-text-muted">截止</span> {{ competition.deadline }}</span>
            <ExternalLink :size="15" class="text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
          </a>
        </div>
        <p class="mt-3 mb-0 text-xs leading-[1.8] text-text-muted">比赛状态和截止时间会变化，点击条目进入官方页面确认报名条件、赛题说明和最终时间。</p>
      </section>

      <section class="mt-14 grid gap-8 border-t border-border pt-8 md:grid-cols-[1fr_2fr] md:gap-14" aria-labelledby="start-here">
        <div>
          <p class="mb-2 text-[11px] tracking-[.14em] text-primary">START HERE</p>
          <h2 id="start-here" class="m-0 font-display text-2xl font-semibold text-text-heading">不知道从哪场开始？</h2>
        </div>
        <div class="grid gap-5 sm:grid-cols-3">
          <div class="border-l border-border pl-4">
            <BarChart3 :size="18" class="text-primary" aria-hidden="true" />
            <h3 class="mt-3 mb-1 text-sm font-medium text-text-heading">先做表格数据</h3>
            <p class="m-0 text-xs leading-[1.8] text-text-secondary">用 Kaggle 入门，学会清洗数据、训练模型和提交结果。</p>
          </div>
          <div class="border-l border-border pl-4">
            <Bot :size="18" class="text-primary" aria-hidden="true" />
            <h3 class="mt-3 mb-1 text-sm font-medium text-text-heading">再做 AI 任务</h3>
            <p class="m-0 text-xs leading-[1.8] text-text-secondary">尝试 NLP、视觉或智能体赛题，记录每次实验的变化。</p>
          </div>
          <div class="border-l border-border pl-4">
            <Braces :size="18" class="text-primary" aria-hidden="true" />
            <h3 class="mt-3 mb-1 text-sm font-medium text-text-heading">最后做工程题</h3>
            <p class="m-0 text-xs leading-[1.8] text-text-secondary">把模型封装成可运行的项目，再和队友一起准备说明文档。</p>
          </div>
        </div>
      </section>

      <div class="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5 text-xs text-text-muted">
        <span class="inline-flex items-center gap-2"><Trophy :size="15" class="text-primary" aria-hidden="true" />平台入口会随官方更新变化</span>
        <span>报名时间、赛题和规则请以对应平台为准</span>
        <RouterLink to="/wiki" class="ml-auto inline-flex items-center gap-1.5 text-primary no-underline hover:no-underline">去维基补基础 <ArrowUpRight :size="14" aria-hidden="true" /></RouterLink>
      </div>
    </section>
  </main>
</template>
