import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import './styles/tokens.css'
import './styles/base.css'

// 等首个路由(含懒加载页面)就绪再挂载,避免首屏出现一次淡入
const app = createApp(App).use(router)
router.isReady().then(() => app.mount('#app'))
