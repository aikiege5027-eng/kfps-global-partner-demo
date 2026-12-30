<script setup>
// 顶部状态栏(Figma: KFPS Mobile → Header 内的 Status Bar / iPhone X (or newer),node I296:2962;1:374)。
// 375×44,透明底(底色由下方页面/导航栏决定);时间组 x21 y12(54×21),文字 9:41 SF Pro Semibold 15/20;
// 右侧信号/Wi-Fi/电池 x293.67 y17.33(66.66×11.34)。
// 每个页面都显示,由 App.vue 统一提供;真机(窄屏)上由系统提供,这里隐藏。
import right from '../assets/icons/status-right.svg'
</script>

<template>
  <div class="status-bar">
    <span class="time">9:41</span>
    <img class="right" :src="right" alt="" />
  </div>
</template>

<style scoped>
.status-bar { position: absolute; top: 0; left: 0; right: 0; height: 44px; z-index: 20; pointer-events: none; }
.time {
  position: absolute; left: 21px; top: 12px; width: 54px; height: 21px;
  display: flex; align-items: flex-start; justify-content: center; padding-top: 1px;
  font-family: 'SF Pro Text', -apple-system, 'Helvetica Neue', sans-serif;
  font-weight: 600; font-size: 15px; line-height: 20px; letter-spacing: -0.0333em; color: var(--kfps-gray-1);
}
.right { position: absolute; left: 293.67px; top: 17.33px; width: 66.66px; height: 11.34px; }
@media (max-width: 480px) { .status-bar { display: none; } }
</style>
