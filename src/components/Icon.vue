<script setup>
// 图标入口。优先使用 src/assets/icons/<name>.svg(从 Figma Icon 页导出的规范图标,基础尺寸 16×16,
// 颜色跟随文字色 currentColor);没有对应文件时回退到下面的占位图标。
// 接入新图标:把 SVG 以 Figma 原名放进 src/assets/icons/ 即可,不用改这里。
import { computed } from 'vue'

const props = defineProps({ name: String, size: { type: [Number, String], default: 24 } })

const files = import.meta.glob('../assets/icons/*.svg', { query: '?raw', import: 'default', eager: true })
const raw = (name) => files[`../assets/icons/${name}.svg`]
const inline = (svg) => svg.replace(/fill="#[0-9A-Fa-f]{3,8}"/g, 'fill="currentColor"')
const svgHtml = computed(() => (raw(props.name) ? inline(raw(props.name)) : null))

// 占位图标(线性、24×24 视窗),等规范图标补齐后可删除
const paths = {
  elevator: 'M5 3h14v18H5zM12 3v18M8.5 9.5 10 8l1.5 1.5M13.5 14.5 15 16l1.5-1.5',
  usb: 'M12 3v14M12 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 11l5-3v-2M12 13l-5-3v-1M6 7.5h2v2H6zM16 4h2v2h-2z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-3.5 3.6-6 8-6s8 2.5 8 6',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  'arrow-right': 'M5 12h14M13 6l6 6-6 6',
  'arrow-up': 'M12 19V5M6 11l6-6 6 6',
  signal: 'M5 19v-3M10 19v-7M15 19v-11M20 19V5',
  bluetooth: 'M7 7l10 10-5 4V3l5 4L7 17',
  wifi: 'M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01',
  menu: 'M4 7h16M4 12h16M4 17h16',
  'door-closed': 'M4 4h16v16H4zM12 4v16',
  'door-open': 'M4 4h16v16H4zM9 4v16M15 4v16',
  'door-area': 'M4 4h16v16H4zM8 4v16M16 4v16M12 9v6',
  'check-rect': 'M4 4h16v16H4zM8 12l3 3 5-6',
}
</script>

<template>
  <span v-if="svgHtml" class="fig-icon" :style="{ width: size + 'px', height: size + 'px' }" v-html="svgHtml" />
  <svg v-else :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name] || ''" />
  </svg>
</template>

<style scoped>
.fig-icon { display: inline-block; line-height: 0; flex: none; }
.fig-icon :deep(svg) { width: 100%; height: 100%; display: block; }
</style>
