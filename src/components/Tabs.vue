<script setup>
// 选项卡。规范见 .kiro/steering/components/tabs.md(Figma: China Design system for mobile → Tabs 选项卡,node 24386:5243)。
// 已实现:theme = normal(下划线)/ tag(胶囊),size = small / large,isometric(等距铺满),禁用。
// 另:item 可带 count(标签后的数量胶囱,UST Fault Log 用,不在规范里)。
// 未实现:card 主题、图标、徽标(规范里有,用到时再加)。
defineProps({
  items: { type: Array, required: true }, // [{ key, label, disabled? }]
  modelValue: String,
  theme: { type: String, default: 'normal' },
  size: { type: String, default: 'small' },
  isometric: Boolean,
  bottomline: Boolean, // 容器底部 0.5px 分割线(normal 主题)
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="tabs" :class="[theme, size, { isometric, bottomline }]" role="tablist">
    <button
      v-for="item in items" :key="item.key" class="item" :class="{ on: modelValue === item.key, off: item.disabled }"
      role="tab" :aria-selected="modelValue === item.key" :disabled="item.disabled"
      @click="emit('update:modelValue', item.key)"
    >
      <span class="label">{{ item.label }}</span>
      <i v-if="item.count !== undefined" class="cnt">{{ item.count }}</i>
    </button>
  </div>
</template>

<style scoped>
.tabs { display: flex; background: var(--bg-color-container); }
.item { position: relative; height: 48px; display: flex; align-items: center; justify-content: center; color: var(--text-color-primary); transition: none; }
.item:active { transform: none; opacity: 1; }
.bottomline { border-bottom: 0.5px solid var(--component-stroke); }
.isometric .item { flex: 1; min-width: 0; }
.label { white-space: nowrap; }
/* 标签后面的数量(例如 All 121):灰底小胶囊,Foot 12/Regular */
.cnt { margin-left: 6px; min-width: 28px; height: 20px; padding: 0 8px; border-radius: 999px; background: var(--bg-color-component); font-style: normal; font-size: 12px; line-height: 20px; font-weight: 400; color: var(--text-color-secondary); text-align: center; }

/* 文字:small = Body 14,large = H7 16;选中 Semibold,未选中 Regular */
.small .label { font-size: 14px; line-height: 22px; font-weight: 400; }
.large .label { font-size: 16px; line-height: 24px; font-weight: 400; }
.item.on .label { font-weight: 600; }
.item.on { color: var(--brand-color); }
.item.off, .item.off.on { color: var(--text-color-disabled); }

/* normal:内边距左右 16,选中项底部 16×3 下划线 */
.normal .item { padding: 0 16px; }
.normal .item.on::after { content: ''; position: absolute; left: 50%; bottom: 0; width: 16px; height: 3px; margin-left: -8px; border-radius: 999px; background: currentColor; }

/* tag:外层内边距 8 4,胶囊高 32、内边距 3 16、圆角 999;选中 brand-color-light,未选中 bg-color-component */
.tag .item { padding: 8px 4px; }
.tag .item .label { display: flex; align-items: center; justify-content: center; width: 100%; height: 32px; padding: 3px 16px; border-radius: 999px; background: var(--bg-color-component); }
.tag .item.on .label { background: var(--brand-color-light); }
</style>
