<script setup>
// 动作面板演示页(不在导航里,地址 /#/demo/action-sheet)。?open=list|icon|grid 可直接打开对应面板,方便截图。
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from '../components/NavBar.vue'
import ActionSheet from '../components/ActionSheet.vue'

const route = useRoute()
const list = ref(false)
const icon = ref(false)
const grid = ref(false)
const picked = ref('')

const listItems = [{ label: '选项一' }, { label: '选项二', tone: 'primary' }, { label: '选项三', tone: 'error' }, { label: '选项四(禁用)', disabled: true }]
const iconItems = [{ label: '选项一', icon: 'app', badge: true }, { label: '选项二', icon: 'app' }, { label: '选项三', icon: 'app' }]
const gridItems = Array.from({ length: 8 }, (_, i) => ({ label: `Title text`, icon: 'app', badge: i === 1 }))

onMounted(() => {
  const o = route.query.open
  if (o === 'list') list.value = true
  if (o === 'icon') icon.value = true
  if (o === 'grid') grid.value = true
})
</script>

<template>
  <NavBar title="ActionSheet 动作面板" />
  <div class="page-scroll demo">
    <button @click="list = true">列表型(带描述、取消)</button>
    <button @click="icon = true">列表型(左对齐、图标、徽标)</button>
    <button @click="grid = true">宫格型(带描述)</button>
    <p v-if="picked">选中:{{ picked }}</p>
  </div>
  <ActionSheet v-model="list" description="描述文字" cancel :items="listItems" @select="(it) => (picked = it.label)" />
  <ActionSheet v-model="icon" align="left" :items="iconItems" @select="(it) => (picked = it.label)" />
  <ActionSheet v-model="grid" theme="grid" description="描述文字" :items="gridItems" @select="(it, i) => (picked = `宫格 ${i + 1}`)" />
</template>

<style scoped>
.demo { padding: 24px 16px; display: flex; flex-direction: column; gap: 12px; }
.demo button { height: 48px; border-radius: var(--radius-md); background: var(--brand-color-light); color: var(--brand-color); font-size: 16px; }
.demo p { color: var(--text-color-secondary); }
</style>
