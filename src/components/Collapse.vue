<script setup>
import Icon from './Icon.vue'
// Collapse 折叠面板 / CollapseGroup 折叠面板组(Figma: China Design system for mobile → Collapse 折叠面板,
// 页面 24386:5265;组件集 Collapse 27716:30544、CollapseGroup 27740:32816;规范见 .kiro/steering/components/collapse.md)。
// - 每个面板:白底,左内边距 16;头部 padding 16px 0、间距 4、底边线 0.5px --component-stroke;
//   标题 H7 16/Regular;右侧可选操作说明文字(action,H7 16/Regular,--text-color-placeholder)+ chevron-down 24(右内边距 16)。
// - 展开后:内容区同样左内边距 16、底边线 0.5px;内层 padding 16px 16px 16px 0,间距 15。内容用默认插槽自定义。
// - theme:default 通栏(宽度铺满);card 卡片(圆角 8,裁切)。
// - accordion:手风琴式,同时只展开一个。
// - disabled:标题、操作说明、内容文字为 --text-color-disabled,不能点。
// 展开时箭头直接调转为朝上(不做旋转动画):图稿里展开态仍是 chevron-down,调转是按常见做法加的(未读到)。
const props = defineProps({
  // [{ key, title, action?, disabled? }]
  items: { type: Array, default: () => [] },
  theme: { type: String, default: 'default' }, // 'default' | 'card'
  accordion: { type: Boolean, default: false },
  expandIcon: { type: Boolean, default: true },
  iconSize: { type: Number, default: 24 }, // 箭头尺寸,规范为 24
})
// 展开的 key 列表
const open = defineModel({ type: Array, default: () => [] })
const isOpen = (k) => open.value.includes(k)
const toggle = (it) => {
  if (it.disabled) return
  if (isOpen(it.key)) open.value = open.value.filter((k) => k !== it.key)
  else open.value = props.accordion ? [it.key] : [...open.value, it.key]
}
</script>

<template>
  <div class="collapse" :class="`theme-${theme}`">
    <section v-for="it in items" :key="it.key" class="panel" :class="{ open: isOpen(it.key), disabled: it.disabled }">
      <button class="head" :class="{ noicon: !expandIcon }" :disabled="it.disabled" :aria-expanded="isOpen(it.key)" @click="toggle(it)">
        <span class="title">{{ it.title }}</span>
        <span v-if="it.action || expandIcon" class="op">
          <span v-if="it.action" class="action">{{ it.action }}</span>
          <Icon v-if="expandIcon" class="chev" name="chevron-down" :size="iconSize" />
        </span>
      </button>
      <div v-if="isOpen(it.key)" class="body">
        <div class="inner"><slot :item="it" /></div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.collapse { display: flex; flex-direction: column; }
/* 类名不用 .card:全局和页面里的 .card 有按下缩放、内边距和描边,会叠加到这里 */
.collapse.theme-card { border-radius: 8px; overflow: hidden; }
.panel { padding-left: 16px; background: var(--bg-color-container); }
.head { width: 100%; display: flex; align-items: center; gap: 4px; padding: 16px 0; border-bottom: 0.5px solid var(--component-stroke); background: none; text-align: left; }
.head.noicon { padding-right: 16px; }
.head:active { transform: none; opacity: 1; }
.title { flex: 1; min-width: 0; font-size: 16px; line-height: 24px; font-weight: 400; color: var(--text-color-primary); }
.op { flex: none; display: inline-flex; align-items: center; justify-content: flex-end; gap: 4px; padding-right: 16px; }
.action { font-size: 16px; line-height: 24px; color: var(--text-color-placeholder); }
.chev { color: var(--text-color-primary); }
.panel.open .chev { transform: rotate(180deg); }
/* 内容区:外层随面板左内边距 16,底边线 0.5px;内层 padding 16 16 16 0、间距 15(Body 14/Regular) */
.body { border-bottom: 0.5px solid var(--component-stroke); }
.inner { display: flex; flex-direction: column; gap: 15px; padding: 16px 16px 16px 0; font-size: 14px; line-height: 22px; color: var(--text-color-primary); }
.panel.disabled .title, .panel.disabled .action, .panel.disabled .chev, .panel.disabled .inner { color: var(--text-color-disabled); }
/* 卡片样式:最后一个面板不画底边线(被圆角裁切,和图稿一致性未核对) */
.collapse.theme-card .panel:last-child .head:not([aria-expanded='true']), .collapse.theme-card .panel:last-child .body { border-bottom: none; }
</style>
