<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ProjectMarquee from '../components/ProjectMarquee.vue'
import { useProjectStars } from '../composables/useProjectStars'
import { memberProjects } from '../data/memberProjects'

const { t } = useI18n()
const starsFor = useProjectStars(memberProjects)
const midpoint = Math.ceil(memberProjects.length / 2)
const rows = [memberProjects.slice(0, midpoint), memberProjects.slice(midpoint)]
</script>

<template>
  <main class="relative isolate flex min-h-[calc(100dvh-68px)] flex-col border-b border-border-light">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 bg-bg-alt bg-[image:linear-gradient(to_right,var(--color-border-light)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border-light)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
    />
    <nav
      class="mx-auto flex w-full max-w-[1160px] items-center gap-2 px-4 pt-6 text-xs text-text-muted md:px-6 md:pt-8"
      :aria-label="t('knowledge.breadcrumb')"
    >
      <RouterLink to="/">{{ t('nav.home') }}</RouterLink>
      <ChevronRight :size="12" aria-hidden="true" />
      <span aria-current="page">{{ t('nav.projects') }}</span>
    </nav>

    <h1
      id="projects-title"
      class="mt-6 mb-0 text-center font-display text-[32px] leading-tight tracking-[.05em] text-text-heading md:mt-8 md:text-[40px] [@media(max-height:500px)]:mt-2! [@media(max-height:500px)]:text-[28px]!"
    >
      {{ t('projects.title') }}
    </h1>

    <section
      id="member-projects"
      aria-labelledby="projects-title"
      class="my-auto flex w-full flex-col gap-[clamp(1.25rem,4.5dvh,3.5rem)] pt-6 pb-[11dvh]"
    >
      <ProjectMarquee
        v-for="(row, index) in rows"
        :key="index"
        :projects="row"
        :reverse="index === 1"
        :stars-for="starsFor"
      />
    </section>
  </main>
</template>
