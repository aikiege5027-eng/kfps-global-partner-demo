<script setup>
// UST 的线缆图标(几何同 src/assets/connect/ust-cable.svg,两处要一起改)。
// 默认灰色;connected 变为 true 时,蓝色按线缆方向从上往下逐段画出:左插头插脚 → 左插头 → 线缆(U 形和拱形)→ 右插头 → 右插头插脚,总长约 1 秒。
defineProps({ connected: Boolean, size: { type: Number, default: 92 }, color: String }) // color:连接后的线条色,默认品牌蓝
</script>

<template>
  <svg class="cable-icon" :width="size" :height="size * 130 / 145" viewBox="0 0 145 130" fill="none" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" :style="color ? { '--cable-fill': color } : null">
    <g class="base">
      <path d="M10 3.4V18.2M37.3 3.4V18.2" />
      <path d="M3.5 23.2A5 5 0 0 1 8.5 18.2H39.9A5 5 0 0 1 44.9 23.2V38.1A12 12 0 0 1 32.9 50.1H15.5A12 12 0 0 1 3.5 38.1Z" />
      <path d="M23.6 50.1V101.6A24.2 24.2 0 0 0 72 101.6V27.7A24.2 24.2 0 0 1 120.3 27.7V78.1" />
      <path d="M100.1 88.3A10.2 10.2 0 0 1 110.3 78.1H130.3A10.2 10.2 0 0 1 140.5 88.3V104.2A9 9 0 0 1 131.5 113.2H109.1A9 9 0 0 1 100.1 104.2Z" />
      <path d="M106.1 113.2V125.8M134 113.2V125.8" />
    </g>
    <g v-if="connected" class="fill">
      <path pathLength="1" style="--d: 0s; --t: 0.03s" d="M10 3.4V18.2M37.3 3.4V18.2" />
      <path pathLength="1" style="--d: 0.03s; --t: 0.21s" d="M3.5 23.2A5 5 0 0 1 8.5 18.2H39.9A5 5 0 0 1 44.9 23.2V38.1A12 12 0 0 1 32.9 50.1H15.5A12 12 0 0 1 3.5 38.1Z" />
      <path pathLength="1" style="--d: 0.24s; --t: 0.5s" d="M23.6 50.1V101.6A24.2 24.2 0 0 0 72 101.6V27.7A24.2 24.2 0 0 1 120.3 27.7V78.1" />
      <path pathLength="1" style="--d: 0.74s; --t: 0.22s" d="M100.1 88.3A10.2 10.2 0 0 1 110.3 78.1H130.3A10.2 10.2 0 0 1 140.5 88.3V104.2A9 9 0 0 1 131.5 113.2H109.1A9 9 0 0 1 100.1 104.2Z" />
      <path pathLength="1" style="--d: 0.96s; --t: 0.03s" d="M106.1 113.2V125.8M134 113.2V125.8" />
    </g>
  </svg>
</template>

<style scoped>
.cable-icon { display: block; overflow: visible; }
.base { stroke: var(--component-border); }
.fill { stroke: var(--cable-fill, var(--brand-color)); }
.fill path { stroke-dasharray: 1 1; stroke-dashoffset: 1; animation: draw var(--t) linear var(--d) both; }
/* 起点先隐藏,避免圆头线帽在还没画到时先露出一个点 */
@keyframes draw { 0% { stroke-opacity: 0; stroke-dashoffset: 1; } 1% { stroke-opacity: 1; stroke-dashoffset: 1; } 100% { stroke-opacity: 1; stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .fill path { animation-duration: 0.01s; animation-delay: 0s; } }
</style>
