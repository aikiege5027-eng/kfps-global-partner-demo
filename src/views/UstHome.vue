<script setup>
// UST(Universal Service)首页。从连接页的 Universal Service Tool 卡片进入。内容待设计。
// 原 App 的 Diagnosis / History 切换改成标题栏右侧的历史记录图标入口(History 页面待设计)。
// 底部主按钮:Button 规范(components/button.md)base + primary + large + rectangle:高 48,内边距 12 20,圆角 6,H7 16/Semibold,
// 默认 brand-color / 白字,按下 brand-color-active,禁用 brand-color-disabled / 白字。未插入线缆时是禁用态,插入后(左侧“模拟操作”面板)才可点。整行铺满(规范只写了 hug,铺满是页面底部主按钮的常规做法,待设计师确认)。
import NavBar from '../components/NavBar.vue'
import Icon from '../components/Icon.vue'
import Dialog from '../components/Dialog.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { cableConnected } from '../data/sim'
import CableIcon from '../components/CableIcon.vue'


// 点 Detect 后弹出 USB 访问确认(UST 原 App 是安卓系统的权限弹窗:允许 “Universal Service Tool” 访问 USB Serial …,取消 / 确定)。
// 文案是我拟的(原截图里的文字被截断了),取消只关闭弹窗,确认进入连接进程页。
const router = useRouter()
const usbAsk = ref(false)
// 确认之后进入连接进程页
const onConfirm = () => router.push('/connect/ust/connecting')
</script>

<template>
  <NavBar title="Universal Service">
    <template #right>
      <!-- 历史记录入口(UST 原 App 的 History)。规范图标库里没有 history,用最接近的 clock -->
      <button class="hdr-btn" aria-label="History"><Icon name="clock" :size="24" /></button>
    </template>
  </NavBar>
  <div class="page-scroll">
    <!-- 欢迎语:样式和连接页一致(22/28 Semibold + 17/22),文案是我拟的,不是 UST 原 App 里的 -->
    <header class="welcome">
      <h2>Hi, Welcome to UST</h2>
      <p>Choose a cable to detect.</p>
      <!-- 次要按钮:Button 规范 base + default + small + round + 后缀图标(高 32,内边距 5 8 5 12,间距 8,图标 18,Body 14/Medium)。
           图标用规范图标库的 jump(UST 原 App 是“方框加箭头”的外链图标,规范里没有完全一样的);文案是我拟的 -->
      <button class="btn-pill">View cable guidelines<Icon name="jump" :size="18" /></button>
    </header>
    <!-- UST 标志性的线缆图标(照 UST 原 App 截图临摹,宽 92);连接成功后原 App 会在右上角出现绿色对勾,这里先不加 -->
    <div class="art">
      <div class="cable">
        <CableIcon :connected="cableConnected" :size="92" />
        <!-- 线缆已插入:右上角绿色对勾(UST 原 App 的连接成功状态);圆 24,success-color -->
        <span v-if="cableConnected" class="ok">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.3 5.8 10 11 4.5" /></svg>
        </span>
      </div>
      <!-- 线缆插入后,图标下面显示控制器品牌(UST 原 App 里是 Schindler,蓝色);等线缆图标变蓝动画走完再淡入。H7 16/Semibold -->
      <p class="brand" :class="{ show: cableConnected }">Schindler</p>
    </div>
  </div>
  <footer class="footer">
    <button class="btn-primary" :disabled="!cableConnected" @click="usbAsk = true">Detect</button>
  </footer>
  <Dialog v-model="usbAsk" @confirm="onConfirm" title="Allow USB access?" content="Allow “Universal Service Tool” to access the connected USB serial device." />
</template>

<style scoped>
.hdr-btn { margin: 12px 0 0; width: 24px; height: 24px; display: grid; place-items: center; color: var(--text-color-primary); }
.page-scroll { padding-bottom: 0 !important; display: flex; flex-direction: column; }
.art { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; padding-bottom: 48px; }
.cable { position: relative; }
.brand { height: 24px; font-size: 16px; line-height: 24px; font-weight: 600; color: var(--brand-color); opacity: 0; }
.brand.show { opacity: 1; transition: opacity 0.3s ease 1s; }
.ok { animation: pop 0.25s ease-out 1s both; position: absolute; right: -15px; top: -8px; width: 24px; height: 24px; border-radius: 50%; background: var(--success-color); display: grid; place-items: center; }
.welcome { padding: 56px 24px 0; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
.welcome .btn-pill { margin-top: 8px; }
.welcome h2 { font-size: 22px; line-height: 28px; font-weight: 600; color: var(--kfps-gray-3); }
.welcome p { font-size: 17px; line-height: 22px; font-weight: 400; color: var(--kfps-gray-5); }
.footer { flex: none; padding: 8px 16px calc(var(--home-indicator-h) + 8px); background: var(--bg-color-container); }
.btn-pill {
  display: flex; align-items: center; gap: 8px; height: 32px; padding: 5px 8px 5px 12px; border-radius: 128px;
  background: var(--bg-color-component); color: var(--text-color-primary);
  font-size: 14px; line-height: 22px; font-weight: 500;
}
.btn-pill:active { background: var(--bg-color-component-active); transform: none; opacity: 1; }
.btn-primary {
  display: flex; align-items: center; justify-content: center;
  width: 100%; height: 48px; padding: 12px 20px; border-radius: 6px;
  background: var(--brand-color); color: var(--text-color-white);
  font-size: 16px; line-height: 24px; font-weight: 600;
}
.btn-primary:disabled { background: var(--brand-color-disabled); color: var(--text-color-white); cursor: not-allowed; }
.btn-primary:not(:disabled):active { background: var(--brand-color-active); transform: none; opacity: 1; }
@keyframes pop { from { opacity: 0; transform: scale(0.4); } to { opacity: 1; transform: scale(1); } }
</style>
