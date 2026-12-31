<script setup>
// 所有页面顶部标题栏的唯一入口。规范见 .kiro/steering/components/navbar.md
// (Figma: China Design system for mobile → NavBar 导航栏 - H5,node 24386:5240)。
// 375×48,白底,标题 H6 18/Semibold,返回箭头 24×24 位于 x12 y12。
import { useRouter } from 'vue-router'
import iconBack from '../assets/icons/chevron-left.svg'

const props = defineProps({
  title: String,
  // backTo:返回到指定页面(replace),不按浏览历史返回;不传则按历史返回
  backTo: String,
  // leftArrow:是否显示返回箭头;Tab 一级页面不显示
  back: { type: Boolean, default: true },
  // type:middle 标题居中(默认) / left 标题靠左(x=44)
  type: { type: String, default: 'middle' },
  // 页面顶部有渐变/图片背景时用透明底,让背景透出来;默认白底(规范值)
  transparent: Boolean,
})
const router = useRouter()
// 没有上一页(例如直接打开或刷新后停在二级页)时,返回到设备页,避免“点不动”
const goBack = () => (props.backTo ? router.replace(props.backTo) : window.history.state && window.history.state.back ? router.back() : router.replace('/device'))
</script>

<template>
  <header class="navbar" :class="{ transparent }">
    <button v-if="back" class="back" aria-label="Back" @click="goBack">
      <img :src="iconBack" alt="" width="24" height="24" />
    </button>
    <h1 v-if="title" :class="type">{{ title }}</h1>
    <!-- 右侧图标区:靠右 16px,顶部对齐 -->
    <div class="right"><slot name="right" /></div>
  </header>
</template>

<style scoped>
.navbar { position: relative; z-index: 5; flex: none; height: 48px; background: var(--bg-color-container); }
.navbar.transparent { background: transparent; }
/* 白底时向上延伸到状态栏区域,和 Figma 里状态栏+导航栏同为白底一致 */
.navbar:not(.transparent)::before { content: ''; position: absolute; left: 0; right: 0; bottom: 100%; height: var(--status-h); background: inherit; }
h1 { position: absolute; top: 11px; left: 0; right: 0; text-align: center; font-size: 18px; line-height: 26px; font-weight: 600; color: var(--text-color-primary); pointer-events: none; }
h1.left { left: 44px; text-align: left; }
.back { position: absolute; left: 12px; top: 12px; width: 24px; height: 24px; display: block; }
.back img { display: block; }
.right { position: absolute; right: 16px; top: 0; display: flex; align-items: flex-start; gap: 4px; }
</style>
