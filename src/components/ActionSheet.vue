<script setup>
// ActionSheet 动作面板(Figma: China Design system for mobile → ActionSheet 动作面板,node 24386:5277)。
// 从屏幕底部弹出,宽 375,顶部圆角 12。两种类型:
//   theme="list" 列表型:每项 padding 16、H7 16/Regular、底边线 0.5px;可带描述、图标、徽标,对齐 center / left;
//                 cancel=true 时,列表与“取消”之间隔 8px(底色 bg-color-component),取消为白底 padding 12/16。
// cancel-text 可改取消文案(多语言用)。
//   theme="grid" 宫格型:每行 4 项,项宽 80,padding 16/8/12,图片或图标 40×40、圆角 6,标题 Foot 12/Regular。
// 遮罩色规范里没有(属于 Popup),先按实际 App 的效果用 rgba(0,0,0,0.5)。
import { ref, onMounted } from 'vue'
import Icon from './Icon.vue'

const open = defineModel({ type: Boolean, default: false })
const props = defineProps({
  theme: { type: String, default: 'list' }, // 'list' | 'grid'
  align: { type: String, default: 'center' }, // 列表项对齐:'center' | 'left'
  description: String, // 顶部描述文字
  cancel: { type: [Boolean, String], default: false }, // true 用“取消”;也可传文案
  cancelText: { type: String, default: '取消' },
  // 列表项:{ label, tone: 'default' | 'primary' | 'error', disabled, icon, badge }
  // 宫格项:{ label, icon(图标名) 或 image(图片地址), badge }
  items: { type: Array, default: () => [] },
})
const emit = defineEmits(['select', 'cancel'])

// Teleport 目标 .phone 要等整棵页面树插入 DOM 后才存在,所以挂载后再渲染
const ready = ref(false)
onMounted(() => { ready.value = true })

const close = () => { open.value = false }
const pick = (item, index) => {
  if (item.disabled) return
  emit('select', item, index)
  close()
}
const onCancel = () => { emit('cancel'); close() }
</script>

<template>
  <Teleport v-if="ready" to=".phone">
    <Transition name="sheet">
      <div v-if="open" class="as-root" @click.self="onCancel">
        <div class="as-panel" :class="[theme, { withCancel: cancel }]">
          <div class="as-body">
            <div v-if="description" class="as-desc" :class="{ border: true }">{{ description }}</div>

            <template v-if="theme === 'list'">
              <button
                v-for="(it, i) in items" :key="i" class="as-cell"
                :class="[align, it.tone || 'default', { disabled: it.disabled, last: i === items.length - 1 }]"
                @click="pick(it, i)"
              >
                <Icon v-if="it.icon" :name="it.icon" :size="24" />
                <span class="as-text">{{ it.label }}<i v-if="it.badge" class="as-dot" /></span>
              </button>
            </template>

            <div v-else class="as-grid">
              <button v-for="(it, i) in items" :key="i" class="as-item" @click="pick(it, i)">
                <span v-if="it.image" class="as-img"><img :src="it.image" alt="" /></span>
                <span v-else class="as-icon"><Icon :name="it.icon || 'app'" :size="24" /></span>
                <span class="as-title">{{ it.label }}<i v-if="it.badge" class="as-dot" /></span>
              </button>
            </div>
          </div>
          <button v-if="cancel" class="as-cancel" @click="onCancel">{{ typeof cancel === 'string' ? cancel : cancelText }}</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* z-index:高于 TabBar(10),低于状态栏(20)和底部 Bar(30) */
.as-root { position: absolute; inset: 0; z-index: 15; display: flex; align-items: flex-end; background: rgba(0, 0, 0, 0.5); }
.as-panel { width: 100%; background: var(--bg-color-container); border-radius: 12px 12px 0 0; overflow: hidden; padding-bottom: var(--home-indicator-h); color: var(--text-color-primary); }
.as-panel.list.withCancel { background: var(--bg-color-component); display: flex; flex-direction: column; gap: 8px; }
.as-cancel { display: block; width: 100%; padding: 12px 16px; background: var(--bg-color-container); font-size: 16px; line-height: 24px; text-align: center; color: var(--text-color-primary); }
.as-panel.list.withCancel .as-cancel { margin-bottom: calc(-1 * var(--home-indicator-h)); padding-bottom: calc(12px + var(--home-indicator-h)); }

.as-desc { padding: 12px 16px; background: var(--bg-color-container); font-size: 14px; line-height: 22px; text-align: center; color: var(--text-color-placeholder); border-bottom: 0.5px solid var(--component-stroke); }
.as-panel.grid .as-desc { text-align: left; border-bottom: 0; }

/* 列表项 */
.as-cell { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 16px; background: var(--bg-color-container); border-bottom: 0.5px solid var(--component-stroke); font-size: 16px; line-height: 24px; color: var(--text-color-primary); }
.as-cell.left { justify-content: flex-start; text-align: left; }
.as-cell.last { border-bottom: 0; }
.as-cell.primary { color: var(--brand-color); }
.as-cell.error { color: var(--error-color); }
.as-cell.disabled { color: var(--text-color-disabled); cursor: not-allowed; }
.as-text { position: relative; }
.as-dot { position: absolute; right: -6px; top: -4px; width: 8px; height: 8px; border-radius: 999px; background: var(--error-color); }

/* 宫格项 */
.as-grid { display: flex; flex-wrap: wrap; padding: 0 0 8px; }
.as-item { width: 80px; padding: 16px 8px 12px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.as-item:nth-child(4n) { margin-right: 0; }
.as-img, .as-icon { width: 40px; height: 40px; border-radius: 6px; display: grid; place-items: center; }
.as-img { overflow: hidden; border: 0.5px solid rgba(20, 20, 20, 0.06); }
.as-img img { width: 100%; height: 100%; object-fit: cover; }
.as-icon { background: var(--bg-color-component); }
.as-title { position: relative; font-size: 12px; line-height: 20px; color: var(--text-color-primary); }

.sheet-enter-active, .sheet-leave-active { transition: background 0.25s ease; }
.sheet-enter-active .as-panel, .sheet-leave-active .as-panel { transition: transform 0.28s cubic-bezier(0.32, 0.72, 0, 1); }
.sheet-enter-from, .sheet-leave-to { background: rgba(0, 0, 0, 0); }
.sheet-enter-from .as-panel, .sheet-leave-to .as-panel { transform: translateY(100%); }
</style>
