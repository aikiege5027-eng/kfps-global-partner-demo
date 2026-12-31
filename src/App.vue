<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from './components/StatusBar.vue'
import TabBar from './components/TabBar.vue'
import HomeIndicator from './components/HomeIndicator.vue'
import CableIcon from './components/CableIcon.vue'
import { t, locale, setLocale } from './i18n'
import { cableConnected, rideRunning, startRide, resetRide, nav, ustSession } from './data/sim'

const route = useRoute()
const router = useRouter()
// 拔出线缆:UST 的页面马上断开,回到插线缆之前的 UST 入口页(/connect/ust);同时停掉模拟乘梯
// 能看到 UST 的设备页(连接中、Unit Info 等),就说明线缆已经插入:直接打开这些页面时,把线缆状态同步成已插入
watch(() => route.path, (p) => { if (p.startsWith('/connect/ust/')) cableConnected.value = true }, { immediate: true })
watch(cableConnected, (on) => {
  if (!on) ustSession.value = false
  if (on) return
  resetRide()
  if (route.path.startsWith('/connect/ust/')) { nav.instant = true; router.replace('/connect/ust') }
})
const base = import.meta.env.BASE_URL
const tab = computed(() => route.meta.tab)

// 层级:/device=1, /device/:id=2。层级变深 push,变浅 pop,同级(切 Tab)淡入淡出。
const depth = (r) => r.path.split('/').filter(Boolean).length
const transitionName = ref('fade')
router.beforeEach((to, from) => {
  if (!from.name) return
  if (nav.instant) { nav.instant = false; transitionName.value = 'none'; return }
  if (to.meta.noAnim) { transitionName.value = 'none'; return } // 进入这个页面时原地切换,不要推入动画(目前只有 UST 连接中页)
  const a = depth(from)
  const b = depth(to)
  transitionName.value = b > a ? 'push' : b < a ? 'pop' : 'fade'
})
</script>

<template>
  <div class="stage">
    <div class="edge-bar" :style="{ background: route.meta.edge || route.meta.bg || 'var(--bg-color-page)' }" aria-hidden="true"></div>
    <!-- 网页端 Demo 语言切换(右上角):中文 / English,和个人信息页里的语言选择是同一个设置 -->
    <div class="lang-switch" role="group" aria-label="Language">
      <button :class="{ on: locale === 'zh' }" @click="setLocale('zh')">中文</button>
      <button :class="{ on: locale === 'en' }" @click="setLocale('en')">English</button>
    </div>
    <aside class="side-left">
      <div class="side-box">
        <h3>{{ t('demo.design') }}</h3>
        <a class="side-link" :href="base + 'ust-compare/index.html'" target="_blank" rel="noopener">{{ t('demo.compare') }}</a>
      </div>
      <!-- 模拟线下动作:控制 UST 页面的线缆状态(演示用,不属于 App 本身) -->
      <div class="sim-box">
        <div class="sim-head">
          <h3>{{ t('demo.sim') }}</h3>
          <!-- 线缆状态:插入后是绿色,拔出后变灰(图标用 UST 代表性的线缆图标) -->
          <CableIcon :connected="cableConnected" :size="20" color="var(--success-color)" />
        </div>
        <div class="sim-btns">
          <button class="sim-btn primary" :disabled="cableConnected" @click="cableConnected = true">{{ t('demo.insert') }}</button>
          <button class="sim-btn" :disabled="!cableConnected" @click="cableConnected = false">{{ t('demo.unplug') }}</button>
        </div>
      </div>
      <!-- 模拟乘客乘梯:控制 Status 页 Live Data 的变化(演示用)。说明分三块:场景设定、六个步骤、使用提示 -->
      <div class="sim-box">
        <h3>{{ t('demo.ride') }}</h3>
        <p class="sim-setup">{{ t('demo.rideSetup') }}</p>
        <ol class="sim-steps">
          <li v-for="n in 6" :key="n">{{ t('demo.step' + n) }}</li>
        </ol>
        <p class="sim-note">{{ t('demo.rideNote') }}</p>
        <div class="sim-btns">
          <button class="sim-btn primary" :disabled="rideRunning" @click="startRide">{{ t('demo.start') }}</button>
          <button class="sim-btn" @click="resetRide">{{ t('demo.reset') }}</button>
        </div>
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
      <h3>{{ t('demo.qrTitle') }}</h3>
      <div class="qr-slot"><img :src="base + 'qr.svg'" alt="QR" /></div>
      <p>{{ t('demo.qrHint') }}</p>
    </aside>
  </div>
</template>
