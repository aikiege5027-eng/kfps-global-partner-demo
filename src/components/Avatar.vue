<script setup>
// Avatar 头像(Figma: Avatar 头像,icon=true 图标头像,shape=circle)。
// small 40(图标 20,内边距 10)/ medium 48(图标 24,内边距 12)/ large 64(图标 32,内边距 16);底色 brand-color-light-hover,图标 brand-color(与实际 App 一致)。
import Icon from './Icon.vue'
defineProps({ size: { type: String, default: 'medium' }, shape: { type: String, default: 'circle' } })
const iconSize = { small: 20, medium: 24, large: 32 }
</script>

<template>
  <span class="avatar" :class="[size, shape]"><Icon name="user" :size="iconSize[size]" /></span>
</template>

<style scoped>
.avatar { flex: none; display: grid; place-items: center; background: var(--brand-color-light-hover); color: var(--brand-color); }
.circle { border-radius: 999px; }
.round { border-radius: 6px; }
.small { width: 40px; height: 40px; }
.medium { width: 48px; height: 48px; }
.large { width: 64px; height: 64px; }
</style>
