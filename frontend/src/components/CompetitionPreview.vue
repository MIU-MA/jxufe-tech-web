<script setup lang="ts">
import { ArrowUpRight, Trophy } from 'lucide-vue-next'
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { fetchCurrentCompetitions, type CurrentCompetition } from '../api/competitions'

const competitions = ref<CurrentCompetition[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    competitions.value = (await fetchCurrentCompetitions()).competitions.slice(0, 3)
  } catch {
    competitions.value = []
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section class="mb-12 border-t border-[var(--color-border)] pt-6" aria-labelledby="home-competitions-title">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p class="mb-2 text-[0.72em] tracking-[0.14em] text-[var(--color-primary)]">OPEN NOW</p>
        <h2 id="home-competitions-title" class="m-0 flex items-center gap-2 font-display text-[1.4em] text-[var(--color-text-heading)]">
          <Trophy :size="18" class="text-[var(--color-primary)]" aria-hidden="true" />竞赛资源
        </h2>
      </div>
      <RouterLink to="/competitions" class="inline-flex items-center gap-1 text-[0.85em] text-[var(--color-primary)] no-underline hover:no-underline">
        查看全部 <ArrowUpRight :size="14" aria-hidden="true" />
      </RouterLink>
    </div>

    <div class="mt-4 border-y border-[var(--color-border-light)]">
      <p v-if="loading" class="m-0 py-5 text-sm text-[var(--color-text-muted)]">正在同步当前比赛…</p>
      <p v-else-if="competitions.length === 0" class="m-0 py-5 text-sm text-[var(--color-text-muted)]">暂时没有检测到开放赛题。</p>
      <a
        v-for="competition in competitions"
        :key="competition.name"
        :href="competition.url"
        target="_blank"
        rel="noreferrer noopener"
        class="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-2 border-b border-[var(--color-border-light)] py-3 last:border-b-0 no-underline hover:no-underline sm:flex sm:items-center sm:gap-3"
      >
        <span class="min-w-0 flex-1 truncate text-[0.92em] text-[var(--color-text)] group-hover:text-[var(--color-primary)]">{{ competition.name }}</span>
        <span class="justify-self-end text-right text-[0.78em] text-[var(--color-text-muted)] sm:shrink-0">{{ competition.platform }}</span>
        <span class="text-[0.78em] tabular-nums text-[var(--color-text-secondary)] sm:shrink-0">截止 {{ competition.deadline }}</span>
        <span class="justify-self-end border border-[var(--color-border)] px-1.5 py-0.5 text-[0.7em] text-[var(--color-primary)] sm:shrink-0">{{ competition.difficulty }}</span>
      </a>
    </div>
  </section>
</template>
