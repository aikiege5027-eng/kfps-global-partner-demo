import { createRouter, createWebHashHistory } from 'vue-router'

// meta.edge: 主屏幕 App 顶部色条的颜色(页面顶部有渐变时,取渐变最上面一行的颜色,避免出现色差)
// meta.tab: 底部 TabBar 高亮项;没有 tab 的页面不显示 TabBar。meta.bg: 页面底色(默认 bg-color-page)
const routes = [
  { path: '/', redirect: '/device' },
  { path: '/device', name: 'device', component: () => import('../views/DeviceList.vue'), meta: { tab: 'device' } },
  { path: '/device/:id', name: 'device-detail', component: () => import('../views/DeviceDetail.vue') },
  // 连接页和实际 App 一致:全屏页,没有底部导航(没有 meta.tab),左上角返回
  { path: '/connect', name: 'connect', component: () => import('../views/Connect.vue'), meta: { bg: 'var(--bg-color-container)' } },
  // UST:非通力梯调试工具,从连接页的 Universal Service Tool 卡片进入(内容待设计)
  { path: '/connect/ust', name: 'ust', component: () => import('../views/UstHome.vue'), meta: { bg: 'var(--bg-color-container)' } },
  { path: '/connect/ust/connecting', name: 'ust-connecting', component: () => import('../views/UstConnecting.vue'), meta: { bg: 'var(--bg-color-container)', noAnim: true } },
  { path: '/connect/ust/unit', name: 'ust-unit', component: () => import('../views/UstUnit.vue') },
  { path: '/connect/ust/unit/edit', name: 'ust-edit', component: () => import('../views/UstEdit.vue'), meta: { bg: 'var(--bg-color-container)' } },
  { path: '/connect/method', name: 'connect-method', component: () => import('../views/ConnectMethod.vue') },
  { path: '/demo/action-sheet', name: 'demo-action-sheet', component: () => import('../views/DemoActionSheet.vue') },
  { path: '/connect/sort', name: 'connect-sort', component: () => import('../views/ConnectSort.vue'), meta: { bg: 'var(--bg-color-container)' } },
  { path: '/profile', name: 'profile', component: () => import('../views/Profile.vue'), meta: { tab: 'profile', bg: 'var(--bg-color-container)' } },
]

export default createRouter({ history: createWebHashHistory(), routes })
