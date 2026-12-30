<script setup>
// 底部 Bar(Figma: KFPS Mobile → iOS/Bars/Home Indicator/On Light,node 296:3003)。
// 375×34,透明底;横条 134×5,圆角 2.5,位于 x121 y20,黑色。
// 每个页面都显示,由 App.vue 统一提供;真机(窄屏)上由系统提供,这里隐藏。
</script>

<template>
  <div class="home-indicator" aria-hidden="true"><i /></div>
</template>

<style scoped>
.home-indicator { position: absolute; left: 0; right: 0; bottom: 0; height: 34px; z-index: 30; pointer-events: none; }
.home-indicator i { position: absolute; left: 121px; top: 20px; width: 134px; height: 5px; border-radius: 2.5px; background: var(--c-grey-900); }
@media (max-width: 480px) { .home-indicator { display: none; } }
</style>
