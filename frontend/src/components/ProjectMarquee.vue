<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ProjectStars from './ProjectStars.vue'
import ProjectLinks from './ProjectLinks.vue'
import type { MemberProject } from '../data/memberProjects'

const props = defineProps<{
  projects: MemberProject[]
  reverse: boolean
  starsFor: (project: MemberProject) => number | undefined
}>()

const { t } = useI18n()
const track = ref<HTMLElement>()
const touching = ref(false)
let fingerX = 0

// Scrub the running animation so releasing a swipe resumes from the same position.
function swipe(event: TouchEvent) {
  const strip = track.value
  const animation = strip?.getAnimations()[0]
  const duration = animation?.effect?.getTiming().duration
  if (!strip || !animation || typeof duration !== 'number' || event.touches.length !== 1) return

  const x = event.touches[0].clientX
  const distance = strip.getBoundingClientRect().width / 2
  const delta = props.reverse ? x - fingerX : fingerX - x
  const next = Number(animation.currentTime) + (delta / distance) * duration
  animation.currentTime = (next + duration) % duration
  fingerX = x
}

function resetAfterKeyboard(event: FocusEvent) {
  const viewport = event.currentTarget
  if (!(viewport instanceof HTMLElement)) return
  if (event.relatedTarget instanceof Node && viewport.contains(event.relatedTarget)) return
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) viewport.scrollLeft = 0
}
</script>

<template>
  <div
    class="group/projects @container relative [--fade:7%] md:[--fade:min(12%,15rem)]"
    :style="{ '--items': projects.length }"
  >
    <div
      class="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_var(--fade),black_calc(100%_-_var(--fade)),transparent)] group-has-[:focus-visible]/projects:overflow-x-auto group-has-[:focus-visible]/projects:[mask-image:none] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none] [scrollbar-width:none]"
      @focusout="resetAfterKeyboard"
    >
      <div
        ref="track"
        class="flex w-max [--loop-time:calc(var(--items)*18s)] [--lead:0.5s] md:[--loop-time:calc(var(--items)*13s)] md:[--lead:3s] motion-safe:animate-project-marquee motion-safe:touch-pan-y motion-safe:touch-pinch-zoom hover:[animation-play-state:paused] group-has-[:focus-visible]/projects:[animation-name:none]"
        :class="{ '[animation-play-state:paused]!': touching, '[animation-direction:reverse]!': reverse }"
        @touchstart.passive="touching = true; fingerX = $event.touches[0].clientX"
        @touchmove.passive="swipe"
        @touchend="touching = false"
        @touchcancel="touching = false"
      >
        <!-- Equal-width lists make the half-track translation loop without a gap. -->
        <ul
          v-for="copy in 2"
          :key="copy"
          class="m-0 flex min-w-[100cqw] shrink-0 list-none px-0 py-2"
          :class="{ 'group-has-[:focus-visible]/projects:hidden motion-reduce:hidden': copy === 2 }"
          :aria-hidden="copy === 2"
        >
          <li
            v-for="project in projects"
            :key="project.id"
            class="relative flex w-[90cqw] grow flex-col items-center px-[6cqw] *:w-full *:max-w-[20rem] after:absolute after:inset-y-1 after:right-0 after:w-px after:bg-border/70 @min-[420px]:w-[clamp(21rem,26cqw,25rem)] @min-[420px]:px-[clamp(1.5rem,2.2cqw,2.5rem)]"
          >
            <div class="flex items-center gap-2.5">
              <img :src="project.avatar" alt="" width="34" height="34" class="size-[34px] rounded-full object-cover" />
              <div>
                <h2 class="m-0 text-[19px] leading-tight font-semibold tracking-tight md:text-[22px]">
                  <a
                    :href="project.repository"
                    target="_blank"
                    rel="noopener noreferrer"
                    :tabindex="copy === 2 ? -1 : undefined"
                    class="text-text-heading! hover:text-primary!"
                  >{{ t(`projects.entries.${project.id}.name`) }}</a>
                </h2>
                <div class="mt-0.5 text-xs leading-tight text-text-secondary">{{ project.owner }}</div>
              </div>
              <ProjectStars
                :project="project"
                :stars="starsFor(project)"
                :tabindex="copy === 2 ? -1 : undefined"
                class="ml-auto text-[13px]"
              />
            </div>
            <p class="mt-2.5 mb-3 grow text-sm leading-[1.75] text-text-secondary">
              {{ t(`projects.entries.${project.id}.description`) }}
            </p>
            <ProjectLinks :project="project" :duplicate="copy === 2" />
          </li>
        </ul>
      </div>
    </div>
    <div
      v-for="edge in ['left', 'right']"
      :key="edge"
      aria-hidden="true"
      class="pointer-events-none absolute inset-y-0 w-[var(--fade)] backdrop-blur-[4px] group-has-[:focus-visible]/projects:hidden motion-reduce:hidden"
      :class="edge === 'left'
        ? 'left-0 [mask-image:linear-gradient(to_right,black,transparent)]'
        : 'right-0 [mask-image:linear-gradient(to_left,black,transparent)]'"
    />
  </div>
</template>
