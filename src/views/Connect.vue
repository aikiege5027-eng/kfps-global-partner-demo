<script setup>
import { ustSession, cableConnected } from '../data/sim'
// 连接页。功能区域取自实际 App(Ver 3.17.0):顶部“问题反馈”+机器人+AI;设备连接(KCE / 群控 / LCE / 扶梯);
// 工具管理(右侧“功能排序”,15 个工具)。版式和图标沿用 Figma「KFPS开发专用」(node 29437:20250)。
// 间距和卡片尺寸按实际 App 实测(实际 App 屏宽 360dp,左右边距 24):卡片高 76、行距 12、列距 16,区块间距 52,首个区块距欢迎语 52,设备类别图标约 21dp,单行工具图标约 22dp。
// 顶部标题栏统一用 NavBar 组件。这一页和实际 App 一致,没有底部 TabBar(路由里没有 meta.tab),从设备页或个人信息页的“连接”进入,左上角返回箭头回到上一页。
import { useRouter } from 'vue-router'
import NavBar from '../components/NavBar.vue'
import Icon from '../components/Icon.vue'
import robot from '../assets/connect/robot.png'
import iconAi from '../assets/connect/ai.svg'
import hero from '../assets/connect/hero.png'
import single from '../assets/connect/m-single.svg'
import group from '../assets/connect/m-group.svg'
import lce from '../assets/connect/m-lce.svg'
import escalator from '../assets/connect/m-escalator.svg'
import ustCable from '../assets/connect/ust-cable.svg'
import { elevatorTypes, orderedTools } from '../data/connect'
import { t } from '../i18n'

const router = useRouter()
const typeIcons = { single, group, lce, escalator }
const toneVar = { purple: 'var(--kfps-purple-5)', orange: 'var(--kfps-orange-5)', blue: 'var(--kfps-blue-5)', green: 'var(--c-green-500)' }
</script>

<template>
  <NavBar>
    <template #right>
      <div class="hdr-right">
        <button class="feedback">{{ t('connect.feedback') }}</button>
        <img class="robot" :src="robot" alt="" width="40" height="40" />
        <img class="ai" :src="iconAi" alt="" />
      </div>
    </template>
  </NavBar>

  <div class="page-scroll">
    <div class="inner">
      <img class="hero" :src="hero" alt="" />

      <div class="welcome">
        <h2>{{ t('connect.welcome') }}</h2>
        <p>{{ t('connect.select') }}</p>
      </div>

      <!-- 设备连接 -->
      <section class="sec first">
        <div class="titles"><h3>{{ t('connect.deviceTitle') }}</h3><p>{{ t('connect.deviceSub') }}</p></div>
        <div class="dev-list">
        <div class="grid2">
          <button v-for="d in elevatorTypes" :key="d.key" class="card dev" :class="{ tight: d.tight }" @click="d.to && router.push(d.to)">
            <span class="ico36"><img :src="typeIcons[d.iconKey]" alt="" /></span>
            <span class="name">{{ t('type.' + d.typeKey) }}</span>
          </button>
        </div>
        <!-- 非通力梯:UST(Universal Service Tool),通栏卡,与上面四张卡间距一致(12) -->
        <button class="card dev ust" @click="router.push(ustSession && cableConnected ? '/connect/ust/unit' : '/connect/ust')">
          <span class="ico36"><img class="ust-ico" :src="ustCable" alt="" /></span>
          <span class="name">{{ t('type.ust') }}</span>
        </button>
        </div>
      </section>

      <!-- 工具管理 -->
      <section class="sec">
        <div class="sec-head">
          <h3>{{ t('connect.toolTitle') }}</h3>
          <button class="sort" @click="router.push('/connect/sort')"><Icon name="menu" :size="14" />{{ t('connect.sort') }}</button>
          <p>{{ t('connect.toolSub') }}</p>
        </div>
        <div class="tools">
          <button v-for="tool in orderedTools" :key="tool.key" class="card tool" :class="{ one: !tool.hasDesc }">
            <span v-if="tool.box" class="ico32"><img :src="tool.box" alt="" /></span>
            <span v-else class="ico32 glyph" :style="{ color: toneVar[tool.tone] }"><Icon :name="tool.glyph" :size="22" /></span>
            <span class="txt"><b>{{ t('tool.' + tool.key + '.title') }}</b><span v-if="tool.hasDesc">{{ t('tool.' + tool.key + '.desc') }}</span></span>
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* 右侧:问题反馈(Link,H7 16/Regular,text-color-link)+ 机器人 40×40 + AI 图标,相对导航栏顶部下移 8px */
.hdr-right { margin-top: 8px; display: flex; align-items: flex-start; gap: 4px; }
.feedback { margin: 8px 8px 0 0; font-size: 15px; line-height: 24px; font-weight: 400; color: var(--text-color-link); }
.robot { width: 40px; height: 40px; display: block; }
.ai { display: block; margin-top: 2.78px; width: 29px; height: 30.44px; }

.inner { position: relative; padding: 45px 24px 29px; }
.hero { position: absolute; left: 0; top: 25px; width: 100%; height: 174px; z-index: -1; pointer-events: none; }

.welcome { display: flex; flex-direction: column; gap: 8px; }
.welcome h2 { font-size: 22px; line-height: 28px; font-weight: 600; color: var(--kfps-gray-3); }
.welcome p { font-size: 17px; line-height: 22px; font-weight: 400; color: var(--kfps-gray-5); }

.sec { margin-top: 52px; display: flex; flex-direction: column; gap: 20px; }
.sec.first { margin-top: 52px; }
.sec-head { display: grid; grid-template-columns: 1fr auto; align-items: center; row-gap: 6px; }
.sec-head p { grid-column: 1 / -1; }
.titles { display: flex; flex-direction: column; gap: 4px; }
.titles h3, .sec-head h3 { font-size: 17px; line-height: 22px; font-weight: 600; color: var(--kfps-gray-1); }
.titles p, .sec-head p { font-size: 15px; line-height: 20px; font-weight: 400; color: var(--kfps-gray-5); }

/* “功能排序”:描边胶囊 1px 品牌色,高 32,文字 13/20,图标 14 */
.sort { flex: none; display: flex; align-items: center; gap: 4px; padding: 5px 12px; border: 1px solid var(--brand-color); border-radius: 18px; font-size: 13px; line-height: 20px; color: var(--brand-color); white-space: nowrap; }

.card { display: flex; align-items: center; height: 76px; background: var(--kfps-bg-blue2); border-radius: var(--radius-lg); text-align: left; color: var(--kfps-gray-3); }
.dev-list { display: flex; flex-direction: column; gap: 12px; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; }
.dev { padding: 0 24px; gap: 24px; }
.ico36 { position: relative; flex: none; width: 24px; height: 24px; }
/* 实际 App 里设备类别图标约 21dp:导出图带阴影,缩到 27 宽后居中 */
.ico36 img { position: absolute; left: 50%; top: 50%; width: 27px; height: auto; transform: translate(-50%, -47%); }
.ust { width: 100%; }
.ico36 img.ust-ico { width: 26px; transform: translate(-50%, -50%); }
.name { font-size: 15px; line-height: 20px; font-weight: 600; }

.tools { display: flex; flex-direction: column; gap: 12px; }
.tool { height: auto; min-height: 76px; padding: 10px 6px 10px 18px; gap: 18px; } /* 实际 App 的说明文字几乎排到卡片右边缘 */
.tool.one { padding-left: 24px; gap: 24px; padding-right: 8px; }
.ico32 { flex: none; width: 32px; height: 32px; }
.ico32 img { display: block; width: 32px; height: 32px; }
.ico32.glyph { width: 24px; height: 24px; display: grid; place-items: center; }
.txt { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.txt b { font-size: 15px; line-height: 20px; font-weight: 600; }
.txt span { font-size: 14px; line-height: 19px; font-weight: 400; }
</style>
