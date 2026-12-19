<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, BarChart3, Bot, Braces, ExternalLink, Trophy } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

type CompetitionKind = '全部' | '机器学习' | '数据科学' | '工程开发' | '智能体'

interface CompetitionPlatform {
  name: string
  mark: string
  description: string
  kinds: CompetitionKind[]
  accent: string
  url: string
  hint: string
}

const activeKind = ref<CompetitionKind>('全部')
const kinds: CompetitionKind[] = ['全部', '机器学习', '数据科学', '工程开发', '智能体']
const platforms: CompetitionPlatform[] = [
  {
    name: 'Kaggle Competitions',
    mark: 'K',
    description: '从 Titanic 入门，到图像、文本、表格和生成式 AI 赛题，适合用 Notebook 练习建模和提交预测结果。',
    kinds: ['机器学习', '数据科学'],
    accent: 'bg-[#20beff] text-white',
    url: 'https://www.kaggle.com/competitions',
    hint: '适合入门与持续刷题',
  },
  {
    name: '阿里云天池',
    mark: '天',
    description: '覆盖大模型、数据算法和工程开发，既有公开赛题，也有日常学习赛，适合中文资料和国内场景。',
    kinds: ['机器学习', '数据科学', '工程开发', '智能体'],
    accent: 'bg-[#ff6a00] text-white',
    url: 'https://tianchi.aliyun.com/competition',
    hint: '国内赛题与工程实践',
  },
  {
    name: 'AIcrowd',
    mark: 'AI',
    description: '聚焦机器学习研究挑战，常见方向包括 NLP、计算机视觉、强化学习和模型评测。',
    kinds: ['机器学习', '智能体'],
    accent: 'bg-[#5b46f0] text-white',
    url: 'https://www.aicrowd.com/challenges',
    hint: '研究型 AI 挑战',
  },
  {
    name: 'DrivenData',
    mark: 'D',
    description: '围绕教育、健康、环境和公共服务等真实问题组织数据科学竞赛，适合练习可复现的解决方案。',
    kinds: ['机器学习', '数据科学'],
    accent: 'bg-[#1f6f5b] text-white',
    url: 'https://www.drivendata.org/competitors/',
    hint: '真实问题与社会影响',
  },
  {
    name: 'DataFountain',
    mark: 'DF',
    description: '面向数据科学和人工智能的中文竞赛平台，可以关注算法、知识图谱、自然语言处理等方向。',
    kinds: ['机器学习', '数据科学'],
    accent: 'bg-[#2457d6] text-white',
    url: 'https://www.datafountain.cn/',
    hint: '中文数据科学赛题',
  },
  {
    name: '华为 ICT 大赛',
    mark: 'H',
    description: '围绕云计算、人工智能、大数据和物联网设计实践赛题，适合组队完成应用方案和技术实现。',
    kinds: ['工程开发', '智能体'],
    accent: 'bg-[#c9232b] text-white',
    url: 'https://e.huawei.com/cn/talent/ict-academy/competition',
    hint: '工程方案与团队协作',
  },
]

const visiblePlatforms = computed(() =>
  activeKind.value === '全部'
    ? platforms
    : platforms.filter((platform) => platform.kinds.includes(activeKind.value)),
)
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
