<script setup>
// 还原 Figma「DeviceView首页」(node 1:21781),375×812。
// 纵向位置:状态栏 0-42,导航栏 42-90,搜索 90-146,总览卡 150-222,筛选 234-256,列表 270 起。
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import NavBar from '../components/NavBar.vue'
import Tag from '../components/Tag.vue'
import { devices, overview } from '../data/mock'
import { t, locale } from '../i18n'
import hero from '../assets/img/hero-device.png'
import iconSearch from '../assets/icons/search.svg'
import iconCaret from '../assets/icons/caret-down.svg'
import thumbCloud from '../assets/icons/device-thumb.svg'
import thumbPlain from '../assets/icons/device-thumb-nocloud.svg'

const router = useRouter()
const keyword = ref('')

const list = computed(() => {
  const k = keyword.value.trim().toLowerCase()
  return k ? devices.filter((d) => `${d.id} ${d.name}`.toLowerCase().includes(k)) : devices
})

// 中文界面里数字不加千分位,英文加;设备号和名称之间:中文用全角竖线,英文用 " | "
const fmt = (n) => (locale.value === 'zh' ? String(n) : n.toLocaleString('en-US'))
const titleOf = (d) => (locale.value === 'zh' ? `${d.id}｜${d.name}` : `${d.id} | ${d.name}`)

const statusTheme = { Online: 'success', Offline: 'warning', Unprovisioned: 'default' }
</script>

<template>
  <div class="hero-bg" :style="{ height: '125px', backgroundImage: `url(${hero})`, backgroundSize: '100% 100%', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 48px)', maskImage: 'linear-gradient(to bottom, transparent 0, #000 48px)' }" />
  <NavBar :title="t('device.title')" :back="false" transparent />
  <div class="page-scroll">
    <div class="search">
      <label>
        <img :src="iconSearch" alt="" width="24" height="24" />
        <input v-model="keyword" :placeholder="t('device.search')" />
      </label>
    </div>

    <section class="overview">
      <div class="stat"><b>{{ fmt(overview.total) }}</b><span>{{ t('device.total') }}</span></div>
      <i />
      <div class="stat"><b>{{ fmt(overview.device247) }}</b><span>{{ t('device.device247') }}</span></div>
      <i />
      <div class="stat"><b class="rate">{{ overview.onlineRate }}</b><span>{{ t('device.onlineRate') }}</span></div>
    </section>

    <div class="filters">
      <button>{{ t('device.type') }}<img :src="iconCaret" alt="" width="18" height="18" /></button>
      <button>24/7<img :src="iconCaret" alt="" width="18" height="18" /></button>
    </div>

    <ul class="cards">
      <li v-for="d in list" :key="d.id" class="card" @click="router.push(`/device/${d.id}`)">
        <div class="thumb"><img :src="d.cloud ? thumbCloud : thumbPlain" alt="" width="44" height="44" /></div>
        <div class="info">
          <p class="title">{{ titleOf(d) }}</p>
          <div class="tags">
            <Tag v-if="d.is247" theme="primary">24/7</Tag>
            <Tag :theme="statusTheme[d.status]">{{ d.status }}</Tag>
          </div>
        </div>
      </li>
      <li v-if="!list.length" class="empty">No devices found</li>
    </ul>
  </div>
</template>

<style scoped>
/* 搜索框:外层 375×56(上下 8、左右 16),内层白色胶囊 高 40 */
.search { height: 56px; padding: 8px 16px; }
.search label { height: 40px; display: flex; align-items: center; gap: 4px; padding: 0 12px; background: var(--bg-color-container); border-radius: var(--radius-pill); }
.search input { flex: 1; min-width: 0; font-size: 16px; line-height: 24px; color: var(--text-color-primary); }
.search input::placeholder { color: var(--text-color-placeholder); }

/* 总览卡:x16 y150 宽 343 高 72,内边距 16,三列各宽 66,分隔线 1×40 */
.overview { margin: 4px 16px 0; padding: 16px; height: 72px; display: flex; align-items: center; justify-content: space-between; background: var(--bg-color-container); border-radius: var(--radius-lg); }
.stat { width: 66px; display: flex; flex-direction: column; align-items: center; gap: 6px; font-family: var(--font-inter); }
.stat b { font-size: 16px; line-height: 19px; font-weight: 600; color: var(--text-color-primary); }
.stat b.rate { color: var(--c-green-600); }
.stat span { font-size: 12px; line-height: 15px; font-weight: 400; color: var(--text-color-secondary); white-space: nowrap; }
.overview i { width: 1px; height: 40px; background: var(--component-stroke); opacity: 0.5; }

/* 筛选行:y234,两项间距 20;与列表间距 14 */
.filters { display: flex; gap: 20px; padding: 12px 16px 0; margin-bottom: 14px; }
.filters button { display: flex; align-items: center; gap: 2px; font-size: 14px; line-height: 22px; color: var(--text-color-primary); }

/* 设备卡片:宽 343,内边距 12,缩略图 56,间距 12;卡片间距 10 */
.cards { list-style: none; padding: 0 16px; display: flex; flex-direction: column; gap: 10px; }
.card { display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--bg-color-container); border-radius: var(--radius-lg); cursor: pointer; }
.thumb { flex: none; position: relative; width: 56px; height: 56px; background: var(--bg-color-page); border-radius: var(--radius-sm); }
.thumb img { position: absolute; right: 0; top: 0; }
.info { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.title { font-size: 16px; line-height: 24px; font-weight: 500; color: var(--text-color-primary); }
.tags { display: flex; align-items: center; gap: 6px; }
.empty { text-align: center; padding: 32px 0; color: var(--text-color-placeholder); }
</style>
