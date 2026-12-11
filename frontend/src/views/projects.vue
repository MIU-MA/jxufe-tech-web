<script setup lang="ts">
import { ArrowUpRight, ChevronRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { memberProjects } from '../data/memberProjects'

const { t } = useI18n()

function revealFocusedProject(event: FocusEvent) {
  const project = event.target
  if (project instanceof HTMLElement && project.matches(':focus-visible')) {
    project.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
}

function resetScrollAfterFocus(event: FocusEvent) {
  const viewport = event.currentTarget
  if (!(viewport instanceof HTMLElement)) return
  if (event.relatedTarget instanceof Node && viewport.contains(event.relatedTarget)) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  viewport.scrollLeft = 0
}
</script>

<template>
  <main class="relative isolate flex min-h-[calc(100dvh-68px)] w-full border-b border-border-light">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 bg-bg-alt bg-[image:linear-gradient(to_right,var(--color-border-light)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border-light)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
    />
    <div class="mx-auto flex w-full max-w-[1160px] flex-col px-4 py-6 md:px-6 md:py-8 [@media(max-height:500px)]:py-3!">
      <nav
        class="flex shrink-0 items-center gap-2 text-xs text-text-muted"
        :aria-label="t('knowledge.breadcrumb')"
      >
        <RouterLink to="/">{{ t('nav.home') }}</RouterLink>
        <ChevronRight :size="12" aria-hidden="true" />
        <span aria-current="page">{{ t('nav.projects') }}</span>
      </nav>

      <h1 class="mt-6 mb-0 text-center font-display text-[34px] leading-tight font-semibold text-text-heading md:mt-8 md:text-[48px] [@media(max-height:500px)]:mt-2! [@media(max-height:500px)]:text-[32px]!">
        {{ t('projects.title') }}
      </h1>

      <div class="flex flex-1 flex-col justify-center pt-5 pb-16 md:pt-6 md:pb-24 [@media(max-height:500px)]:py-2!">
        <section
          id="member-projects"
          class="group/projects @container relative w-full overflow-hidden [--edge-width:clamp(1.25rem,3.5cqw,2.75rem)]"
          :aria-label="t('projects.gallery.label')"
        >
          <div
            class="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_var(--edge-width),black_calc(100%_-_var(--edge-width)),transparent)] [scrollbar-width:none] group-has-[:focus-visible]/projects:overflow-x-auto group-has-[:focus-visible]/projects:[mask-image:none] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
            @focusin="revealFocusedProject"
            @focusout="resetScrollAfterFocus"
          >
            <div
              class="flex w-max motion-safe:animate-project-marquee motion-safe:md:[animation-duration:44s]! group-hover/projects:[animation-play-state:paused] group-has-[:focus-visible]/projects:[animation-name:none]"
            >
              <!-- Each group spans at least the viewport, so one complete row is always visible. -->
              <ul
                v-for="copy in 2"
                :key="copy"
                class="m-0 flex min-w-[100cqw] list-none items-stretch gap-4 px-2 py-3 md:gap-8 md:px-4 md:py-5"
                :class="copy === 2 ? 'group-has-[:focus-visible]/projects:hidden motion-reduce:hidden' : undefined"
                :aria-hidden="copy === 1 ? undefined : true"
              >
                <li
                  v-for="project in memberProjects"
                  :key="project.id"
                  class="relative flex w-60 min-w-0 shrink-0 grow after:pointer-events-none after:absolute after:inset-y-3 after:-right-2 after:w-px after:bg-border/70 md:w-64 md:after:-right-4"
                >
                  <a
                    :href="project.repository"
                    :tabindex="copy === 1 ? undefined : -1"
                    :aria-labelledby="`project-name-${copy}-${project.id}`"
                    :aria-describedby="`project-description-${copy}-${project.id}`"
                    class="group/project flex w-full flex-col gap-3 px-4 py-3 text-text-heading! no-underline transition-colors hover:text-primary! hover:no-underline focus-visible:outline-offset-0! md:gap-3.5 md:px-5 md:py-4"
                  >
                    <div class="flex items-center gap-3">
                      <img
                        :src="project.avatar"
                        alt=""
                        width="40"
                        height="40"
                        class="size-10 shrink-0 rounded-sm object-cover"
                      />
                      <h2
                        :id="`project-name-${copy}-${project.id}`"
                        class="m-0 min-w-0 text-[15px] leading-snug font-semibold wrap-anywhere md:text-base"
                      >
                        {{ t(`projects.entries.${project.id}.name`) }}
                      </h2>
                      <ArrowUpRight
                        :size="13"
                        class="shrink-0 text-text-muted transition-colors group-hover/project:text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      :id="`project-description-${copy}-${project.id}`"
                      class="m-0 text-[13px] leading-relaxed text-text-secondary md:text-sm"
                    >
                      {{ t(`projects.entries.${project.id}.description`) }}
                    </p>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-y-0 left-0 w-[var(--edge-width)] backdrop-blur-[5px] [mask-image:linear-gradient(to_right,black,transparent)] group-has-[:focus-visible]/projects:hidden motion-reduce:hidden"
          />
          <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-y-0 right-0 w-[var(--edge-width)] backdrop-blur-[5px] [mask-image:linear-gradient(to_left,black,transparent)] group-has-[:focus-visible]/projects:hidden motion-reduce:hidden"
          />
        </section>
      </div>
    </div>
  </main>
</template>
