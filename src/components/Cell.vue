<script setup>
// Cell 单元格(Figma: China Design system for mobile → Cell 单元格)。
// 行容器:左右内边距各 16(分割线左右都留 16,和实际 App 一致;组件库的分割线右侧贴到页面边缘),内容区上下 16,内容区与右侧区间距 16,左图标/头像与文字间距 12,
// 右侧 note 与箭头间距 4;单行最小高 56;标题 H7 16/Regular,note H7 16/Regular(text-color-placeholder);
// 底边线 0.5px component-stroke。
// iconColor:左图标颜色(默认跟随文字色);strong:标题用 H7 16/Semibold(账号名)。
// 插槽:left(替换左图标,如头像)、right(替换 note 和箭头,如 Switch)。
import Icon from './Icon.vue'
defineProps({
  title: String,
  icon: String, // 左图标名(24×24)
  note: String, // 右侧说明文字
  arrow: Boolean, // 右侧 chevron-right
  bordered: { type: Boolean, default: true },
  iconColor: String,
  strong: Boolean,
})
</script>

<template>
  <div class="cell">
    <div class="row" :class="{ bordered }">
      <div class="content">
        <slot name="left"><Icon v-if="icon" :name="icon" :size="24" :style="{ color: iconColor }" /></slot>
        <span class="title" :class="{ strong }">{{ title }}</span>
      </div>
      <div class="operation">
        <slot name="right">
          <span v-if="note" class="note">{{ note }}</span>
          <Icon v-if="arrow" name="chevron-right" :size="24" />
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cell { padding: 0 16px; background: var(--bg-color-container); color: var(--text-color-primary); }
.row { display: flex; align-items: center; gap: 16px; padding: 16px 0; min-height: 56px; }
.row.bordered { border-bottom: 0.5px solid var(--component-stroke); }
.content { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; }
.title { flex: 1; min-width: 0; font-size: 16px; line-height: 24px; font-weight: 400; text-align: left; }
.title.strong { font-weight: 600; }
.operation { flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 4px; }
.note { font-size: 16px; line-height: 24px; font-weight: 400; color: var(--text-color-placeholder); }
</style>
