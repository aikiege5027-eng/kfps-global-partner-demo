<script setup>
// theme: primary(24/7) | success(Online) | warning(Offline) | default(Unprovisioned)
defineProps({ theme: { type: String, default: 'default' }, small: Boolean })
</script>

<template>
  <span class="tag" :class="[theme, { small }]"><slot /></span>
</template>

<style scoped>
.tag { display: inline-flex; align-items: center; justify-content: center; padding: 2px 8px; border: 1px solid; border-radius: var(--radius-sm); font-size: 12px; line-height: 20px; font-weight: 400; background: transparent; white-space: nowrap; }
.tag.small { padding: 2px 6px; font-size: 10px; line-height: 16px; }
.primary { color: var(--brand-color); border-color: var(--brand-color); background: var(--brand-color-light); border-radius: var(--radius-xs); }
.success { color: var(--success-color); border-color: var(--success-color); }
.warning { color: var(--warning-color); border-color: var(--warning-color); }
.default { color: var(--text-color-primary); border-color: var(--component-border); }
</style>
