import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import './styles/tokens.css'
import './styles/base.css'

// 线上更新后,旧页面缓存里的页面文件名会失效(404),点标签会“没反应”。检测到加载失败就刷新一次,拿到最新版本。
const reloadOnce = () => {
  const k = 'kfps.reloaded'
  if (sessionStorage.getItem(k)) return
  sessionStorage.setItem(k, '1')
  location.reload()
}
window.addEventListener('vite:preloadError', (e) => { e.preventDefault(); reloadOnce() })
router.onError((err) => {
  if (/dynamically imported module|Importing a module script failed|Failed to fetch/i.test(String(err && err.message))) reloadOnce()
})
router.afterEach(() => sessionStorage.removeItem('kfps.reloaded'))

// 等首个路由(含懒加载页面)就绪再挂载,避免首屏出现一次淡入
const app = createApp(App).use(router)
router.isReady().then(() => app.mount('#app'))
