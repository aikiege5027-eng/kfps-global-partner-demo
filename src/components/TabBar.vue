<script setup>
// 规范:China Design system for mobile → TabBar 底部标签栏(24386:5242),变体 item=3、layout=horizontal、theme=tag、shape=normal。
// 通栏 375 宽,高度随内容撑开(内边距 8+8 + 项高 40 = 56),白底,上边框 0.5px;三项等分,间距 8。
// 选中项:胶囊底 brand-color-light,图标和文字 brand-color,文字 Foot 10/Semibold;未选中 10/Regular。
import { t } from '../i18n'
import Icon from './Icon.vue'
import elevator from '../assets/icons/tab-elevator.svg?raw'
import usb from '../assets/icons/tab-usb.svg?raw'
import user from '../assets/icons/tab-user.svg?raw'

// 两种用法:
// 1) 不传 items:App 底部三个 Tab(设备/连接/我的),用路由链接,由 App.vue 渲染;
// 2) 传 items([{ key, label, icon }],icon 为规范图标名,label 直接显示,不走多语言)+ v-model:页面内自己的切换(例如 UST 的 Unit Info / Status / Fault Log / Parameters,4 项)。
defineProps({ active: String, items: Array, modelValue: String })
const emit = defineEmits(['update:modelValue'])

// 内联 SVG,并把填充色改成 currentColor,选中/未选中只改文字色
const inline = (svg) => svg.replace(/fill="#[0-9A-Fa-f]{3,8}"/g, 'fill="currentColor"')

const tabs = [
  { key: 'device', label: 'tab.device', icon: inline(elevator), to: '/device' },
  { key: 'connect', label: 'tab.connect', icon: inline(usb), to: '/connect' },
  { key: 'profile', label: 'tab.profile', icon: inline(user), to: '/profile' },
]
</script>

<template>
  <nav class="tabbar">
    <div v-if="items" class="items">
      <button v-for="it in items" :key="it.key" class="item" :class="{ on: modelValue === it.key }" @click="emit('update:modelValue', it.key)">
        <Icon :name="it.icon" :size="20" />
        <span>{{ it.label }}</span>
      </button>
    </div>
    <div v-else class="items">
      <router-link v-for="tab in tabs" :key="tab.key" :to="tab.to" class="item" :class="{ on: active === tab.key }">
        <!-- 用图标作遮罩,选中/未选中只改颜色 -->
        <i class="ico" v-html="tab.icon" />
        <span>{{ t(tab.label) }}</span>
      </router-link>
    </div>
  </nav>
</template>

<style scoped>
.tabbar { position: absolute; left: 0; right: 0; bottom: 0; padding-bottom: var(--tabbar-pad-b, var(--home-indicator-h)); background: var(--bg-color-container); z-index: 10; }
.items { padding: 8px; display: flex; gap: 8px; border-top: 0.5px solid var(--component-stroke); }
.item { border: 0; background: none; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2px 16px; border-radius: 24px; text-decoration: none; color: var(--text-color-primary); font-size: 10px; line-height: 16px; font-weight: 400; }
.item.on { background: var(--brand-color-light); color: var(--brand-color); font-weight: 600; border-radius: var(--radius-pill); }
/* 点击不缩放(覆盖全局 button:active 的缩放和透明) */
.item:active { transform: none; opacity: 1; }
.ico { display: block; width: 20px; height: 20px; line-height: 0; }
.ico :deep(svg) { width: 20px; height: 20px; display: block; }
@media (max-width: 480px) { .tabbar { --tabbar-pad-b: max(calc(var(--home-indicator-h) - 14px), 8px); } } /* 真机:底部留白收紧,标签更靠近底边 */
/* 底部 Bar 由 HomeIndicator 组件统一绘制,这里只留出它的高度 */
</style>
