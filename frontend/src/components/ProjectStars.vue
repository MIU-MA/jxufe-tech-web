<script setup lang="ts">
import { Star } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { MemberProject } from '../data/memberProjects'

defineProps<{ project: MemberProject; stars?: number }>()
const { t } = useI18n()
</script>

<template>
  <a
    :href="`${project.repository}/stargazers`"
    :aria-label="`${project.repo} · ${stars ?? project.stars} Stars`"
    :title="stars == null ? t('projects.snapshot') : 'GitHub Stars'"
    target="_blank"
    rel="noopener noreferrer"
    class="inline-flex items-center gap-1.5 font-medium text-text! tabular-nums"
  >
    <Star :size="16" class="fill-amber-300 stroke-amber-600 dark:stroke-amber-400" aria-hidden="true" />
    {{ stars ?? project.stars }}
  </a>
</template>
