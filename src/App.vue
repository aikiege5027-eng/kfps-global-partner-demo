<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from './components/StatusBar.vue'
import TabBar from './components/TabBar.vue'
import HomeIndicator from './components/HomeIndicator.vue'

const route = useRoute()
const router = useRouter()
const base = import.meta.env.BASE_URL
const tab = computed(() => route.meta.tab)

// 层级:/device=1, /device/:id=2。层级变深 push,变浅 pop,同级(切 Tab)淡入淡出。
const depth = (r) => r.path.split('/').filter(Boolean).length
const transitionName = ref('fade')
router.beforeEach((to, from) => {
  if (!from.name) return
  const a = depth(from)
  const b = depth(to)
  transitionName.value = b > a ? 'push' : b < a ? 'pop' : 'fade'
})
</script>

<template>
  <div class="stage">
    <div class="edge-bar" :style="{ background: route.meta.edge || route.meta.bg || 'var(--bg-color-page)' }" aria-hidden="true"></div>
    <aside class="side-left">
      <div class="side-box">
        <h3>设计方案</h3>
        <a class="side-link" :href="base + 'ust-compare/index.html'" target="_blank" rel="noopener">UST 入口方案对比 ↗</a>
      </div>
    </aside>
    <div class="phone">
      <div class="page">
        <router-view v-slot="{ Component, route: r }">
          <Transition :name="transitionName">
            <div :key="r.path" class="view" :class="{ 'has-tabbar': r.meta.tab }" :style="r.meta.bg ? { background: r.meta.bg } : null">
              <component :is="Component" />
            </div>
          </Transition>
        </router-view>
      </div>
      <StatusBar />
      <TabBar v-if="tab" :active="tab" />
      <HomeIndicator />
    </div>

    <aside class="side-tip">
      <h3>用手机体验</h3>
      <div class="qr-slot"><img :src="base + 'qr.svg'" alt="扫码体验" /></div>
      <p>手机扫码打开后,点“分享 → 添加到主屏幕”,即可全屏像 App 一样使用。</p>
    </aside>
  </div>
</template>
