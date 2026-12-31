<script setup>
import { ustSession } from '../data/sim'
// UST 连接进程页:点 Detect → 确认 USB 访问 → 进入这里。
// 进度参照 Figma「KFPS开发专用」→ 链接中(node 16055:74124)。稿里的纸飞机动图(src/assets/connect/paper-airplane.gif)先拿掉了,文件还留着,要用时再放回来。
// 进度条宽 286、高 4,进度色 brand-color,底色取规范的 component-stroke;百分比文字在条下面 16 处,17px Medium,brand-color(原稿是 “88% 加载中…”,这里只留百分比,文字说明挪到进度条上方)。
// 进度是演示用的假进度:约 4 秒从 0 走到 100%,之后停在 100%(连接完成后的页面还没做)。
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import NavBar from '../components/NavBar.vue'

const router = useRouter()
const percent = ref(0)
// 0–70% 检测线缆,70–100% 读取控制器信息
const stage = computed(() => (percent.value < 70 ? 'Detecting…' : 'Reading controller info…'))
const cancel = () => router.back()
// 波形:平线 → P 波(小鼓包)→ 小凹 → R 波(高尖峰)→ S 波(低谷)→ T 波(宽鼓包)→ 平线
const wave = 'M4 36H57C61 36 62 30 66 30C70 30 71 36 75 36H83L89 41L98 8L107 60L113 36H123C128 36 129 26 136 26C143 26 144 36 149 36H202'
let timer, done
onMounted(() => {
  const start = performance.now()
  const total = 4000
  timer = setInterval(() => {
    const p = Math.min(100, Math.round(((performance.now() - start) / total) * 100))
    percent.value = p
    if (p >= 100) {
      clearInterval(timer)
      // 读完控制器信息,稍停一下进入设备页(替换当前页,返回时不再回到进度页)
      done = setTimeout(() => { ustSession.value = true; router.replace('/connect/ust/unit') }, 400)
    }
  }, 50)
})
onBeforeUnmount(() => { clearInterval(timer); clearTimeout(done) })
</script>

<template>
  <NavBar title="Universal Service" />
  <div class="page-scroll">
    <!-- 控制器品牌 + 当前阶段(UST 原 App 的检测页:Schindler 蓝色小字,Detecting… 黑色大字)。0–70% 检测线缆,70–100% 读取控制器信息 -->
    <div class="status">
      <p class="brand">Schindler</p>
      <h2>{{ stage }}</h2>
    </div>
    <!-- 检测中的波形线(参照 UST 原 App 检测页的心电图式波形):浅蓝底线 + 一段亮蓝从左向右不断扫过。 -->
    <svg class="wave" width="206" height="72" viewBox="0 0 206 72" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="wave-base" :d="wave" />
      <path class="wave-run" pathLength="1" :d="wave" />
    </svg>
  </div>
  <!-- 底部次要按钮 Cancel:Button 规范 base + light + large + rectangle(高 48,内边距 12 20,圆角 6,H7 16/Semibold,brand-color-light 底 / brand-color 字),整行铺满 -->
  <footer class="footer">
    <button class="btn-secondary" @click="cancel">Cancel</button>
  </footer>
</template>

<style scoped>
.page-scroll { display: flex; flex-direction: column; align-items: center; justify-content: center; padding-bottom: 112px; }
.wave { display: block; margin-top: 56px; }
.wave path { stroke-width: 3; }
.wave-base { stroke: var(--brand-color); opacity: 0.2; }
.wave-run { stroke: var(--brand-color); stroke-dasharray: 0.18 2; animation: wave-run 1.8s linear infinite; }
@keyframes wave-run { from { stroke-dashoffset: 0.18; } to { stroke-dashoffset: -1; } }
@media (prefers-reduced-motion: reduce) { .wave-run { animation: none; stroke-dasharray: none; opacity: 0; } }
.status { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.brand { font-size: 18px; line-height: 26px; font-weight: 600; color: var(--brand-color); }
.status h2 { font-size: 24px; line-height: 32px; font-weight: 400; color: var(--text-color-primary); }
.footer { flex: none; padding: 8px 16px calc(var(--home-indicator-h) + 8px); background: var(--bg-color-container); }
.btn-secondary {
  display: flex; align-items: center; justify-content: center;
  width: 100%; height: 48px; padding: 12px 20px; border-radius: 6px;
  background: var(--brand-color-light); color: var(--brand-color);
  font-size: 16px; line-height: 24px; font-weight: 600;
}
.btn-secondary:active { background: var(--brand-color-light-active); transform: none; opacity: 1; }
</style>
