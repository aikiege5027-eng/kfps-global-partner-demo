<script setup>
// 功能排序页(点连接页“功能排序”进入),取自实际 App:按住右侧 ≡ 上下拖动调整工具顺序,松手后保存,连接页按新顺序显示。
// 版式(实测,屏宽 360):提示文字蓝色 15,卡片左右边距 12、高 64、间距 16;图标统一为 32×32 彩色方块;右侧 ≡ 为拖动手柄。
import { ref, onBeforeUnmount } from 'vue'
import NavBar from '../components/NavBar.vue'
import Icon from '../components/Icon.vue'
import { tools, toolOrder, saveToolOrder } from '../data/connect'
import { t, locale } from '../i18n'

const toneVar = { purple: 'var(--kfps-purple-5)', orange: 'var(--kfps-orange-5)', blue: 'var(--kfps-blue-5)', green: 'var(--c-green-500)' }
const byKey = Object.fromEntries(tools.map((t) => [t.key, t]))

const list = ref([...toolOrder.value]) // 拖动过程中的临时顺序
const PITCH = 80 // 卡片高 64 + 间距 16
const dragKey = ref(null)
const dy = ref(0)
let from = 0
let cur = 0
let startY = 0

const onDown = (e, index) => {
  e.currentTarget.setPointerCapture(e.pointerId)
  dragKey.value = list.value[index]
  from = cur = index
  startY = e.clientY
  dy.value = 0
}
const onMove = (e) => {
  if (dragKey.value === null) return
  dy.value = e.clientY - startY
  const target = Math.max(0, Math.min(list.value.length - 1, Math.round(from + dy.value / PITCH)))
  if (target !== cur) {
    const next = [...list.value]
    next.splice(cur, 1)
    next.splice(target, 0, dragKey.value)
    list.value = next
    cur = target
  }
}
const onUp = () => {
  if (dragKey.value === null) return
  dragKey.value = null
  dy.value = 0
  saveToolOrder(list.value)
}
onBeforeUnmount(onUp)

// 被拖动的卡片跟手:列表实时重排后,用位移补偿它的 DOM 位置差
const styleOf = (key) => (key === dragKey.value ? { transform: `translateY(${dy.value - (cur - from) * PITCH}px)`, zIndex: 2, transition: 'none' } : null)
</script>

<template>
  <NavBar :title="t('sort.title')" />
  <div class="page-scroll">
    <p class="hint">{{ locale === 'zh' ? t('sort.hint') : '' }}</p>
    <ul class="list">
      <li v-for="(key, i) in list" :key="key" class="item" :class="{ dragging: key === dragKey }" :style="styleOf(key)">
        <span v-if="byKey[key].box" class="sq"><img :src="byKey[key].box" alt="" /></span>
        <span v-else class="sq tone" :style="{ background: toneVar[byKey[key].tone] }"><Icon :name="byKey[key].glyph" :size="20" /></span>
        <span class="txt"><b>{{ t('tool.' + key + '.title') }}</b><span v-if="byKey[key].hasDesc">{{ t('tool.' + key + '.desc') }}</span></span>
        <button class="handle" aria-label="拖动排序" @pointerdown="onDown($event, i)" @pointermove="onMove" @pointerup="onUp" @pointercancel="onUp">
          <Icon name="menu" :size="22" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.hint { padding: 8px 20px 8px; font-size: 15px; line-height: 20px; color: var(--brand-color); }
.list { list-style: none; padding: 0 12px 24px; display: flex; flex-direction: column; gap: 16px; }
.item { position: relative; display: flex; align-items: center; gap: 16px; height: 64px; padding: 0 0 0 16px; background: var(--kfps-bg-blue2); border-radius: var(--radius-lg); color: var(--kfps-gray-3); transition: transform 0.18s ease; }
.item.dragging { box-shadow: 0 6px 20px rgba(20, 30, 60, 0.16); }
.sq { flex: none; width: 32px; height: 32px; border-radius: 2px; overflow: hidden; display: grid; place-items: center; }
.sq img { display: block; width: 32px; height: 32px; }
.sq.tone { color: #fff; }
.txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.txt b { font-size: 15px; line-height: 20px; font-weight: 600; }
.txt span { font-size: 14px; line-height: 19px; font-weight: 400; }
/* 拖动手柄:右侧 ≡,品牌蓝;touch-action:none 让手指拖动时页面不跟着滚 */
.handle { flex: none; width: 56px; height: 100%; display: grid; place-items: center; color: var(--brand-color); touch-action: none; cursor: grab; }
.handle:active { transform: none; opacity: 1; }
</style>
