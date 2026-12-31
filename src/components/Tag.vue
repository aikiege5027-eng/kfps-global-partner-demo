<script setup>
// theme: primary(24/7) | success(Online) | warning(Offline) | danger(Error,lightOutline:浅红底 + 红描边 + 红字) | default(Unprovisioned)
// size: 默认 medium(12px);small(10px);large(规范 large:内边距 3 10,Body 14/Regular)
defineProps({ theme: { type: String, default: 'default' }, small: Boolean, large: Boolean })
</script>

<template>
  <span class="tag" :class="[theme, { small, large }]"><slot /></span>
</template>

<style scoped>
.tag { display: inline-flex; align-items: center; justify-content: center; padding: 2px 8px; border: 1px solid; border-radius: var(--radius-sm); font-size: 12px; line-height: 20px; font-weight: 400; background: transparent; white-space: nowrap; }
.tag.large { padding: 3px 10px; font-size: 14px; line-height: 22px; gap: 6px; }
.tag.small { padding: 2px 6px; font-size: 10px; line-height: 16px; }
.primary { color: var(--brand-color); border-color: var(--brand-color); background: var(--brand-color-light); border-radius: var(--radius-xs); }
.success { color: var(--success-color); border-color: var(--success-color); }
.warning { color: var(--warning-color); border-color: var(--warning-color); }
.danger { color: var(--error-color); border-color: var(--error-color); background: var(--error-color-light); }
.default { color: var(--text-color-primary); border-color: var(--component-border); }
</style>
