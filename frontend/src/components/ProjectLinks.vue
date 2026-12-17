<script setup lang="ts">
import { ArrowUpRight, Github } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { MemberProject } from '../data/memberProjects'

defineProps<{ project: MemberProject; duplicate?: boolean }>()
const { t } = useI18n()

const languageColors: Record<string, string> = {
  TypeScript: 'bg-[#3178c6]',
  JavaScript: 'bg-[#f1d74e]',
  Vue: 'bg-[#41b883]',
  Rust: 'bg-[#dea584]',
}
</script>

<template>
  <div class="flex items-center gap-2.5 text-xs leading-5 text-text-secondary md:gap-3">
    <span class="mr-auto inline-flex items-center gap-1.5">
      <span class="size-2 rounded-full" :class="languageColors[project.language]" />
      {{ project.language }}
    </span>
    <a
      v-if="project.website"
      :href="project.website"
      :tabindex="duplicate ? -1 : undefined"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-1 whitespace-nowrap"
    >
      {{ t('projects.website') }} <ArrowUpRight :size="14" aria-hidden="true" />
    </a>
    <a
      :href="project.repository"
      :tabindex="duplicate ? -1 : undefined"
      :aria-label="`GitHub · ${project.owner}/${project.repo}`"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-1.5 font-medium"
    >
      <Github :size="15" aria-hidden="true" /> GitHub
    </a>
  </div>
</template>
