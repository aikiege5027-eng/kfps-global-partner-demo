<script setup>
// 个人信息页。内容(账号、问题反馈、语言、深色模式、应用版本、退出登录)取自实际 App;
// 文字、图标、Cell、Switch、Avatar 用设计规范里的组件。
import { ref, computed } from 'vue'
import NavBar from '../components/NavBar.vue'
import Cell from '../components/Cell.vue'
import Avatar from '../components/Avatar.vue'
import Switch from '../components/Switch.vue'
import ActionSheet from '../components/ActionSheet.vue'
import { profile } from '../data/mock'
import { t, locale, locales, languageName, setLocale } from '../i18n'

// 深色模式目前只是开关的演示,没有真正切换主题(规范里的深色令牌还没实现)
const dark = ref(false)

// 语言选择:点“语言”弹出动作面板(列表型 + 取消),当前语言用 primary 蓝色标出,与实际 App 一致
const langOpen = ref(false)
const langItems = computed(() => locales.map((l) => ({ label: l.name, key: l.key, tone: l.key === locale.value ? 'primary' : 'default' })))
// 左侧图标用品牌色,与实际 App 一致(规范里的 brand-color)
const brand = 'var(--brand-color)'
</script>

<template>
  <NavBar :title="t('profile.title')" :back="false" />
  <div class="page-scroll">
    <div class="cells">
      <Cell :title="profile.account" strong>
        <template #left><Avatar /></template>
      </Cell>
      <Cell :title="t('profile.feedback')" icon="document" :icon-color="brand" arrow />
      <Cell :title="t('profile.language')" icon="language" :icon-color="brand" :note="languageName()" arrow @click="langOpen = true" />
      <Cell :title="t('profile.darkMode')" icon="moon" :icon-color="brand">
        <template #right><Switch v-model="dark" size="small" /></template>
      </Cell>
      <Cell :title="t('profile.version')" icon="project" :icon-color="brand" :note="profile.version" :bordered="false" />
    </div>
    <button class="logout">{{ t('profile.logout') }}</button>
  </div>
  <ActionSheet v-model="langOpen" cancel :cancel-text="t('common.cancel')" :items="langItems" @select="(it) => setLocale(it.key)" />
</template>

<style scoped>
.cells { background: var(--bg-color-container); }
.logout { display: block; width: calc(100% - 32px); height: 40px; margin: 16px; border: 1px solid var(--error-color); border-radius: var(--radius-sm); background: var(--bg-color-container); color: var(--error-color); font-size: 16px; line-height: 24px; }
</style>
