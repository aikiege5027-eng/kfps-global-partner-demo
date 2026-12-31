<script setup>
// Calendar 日历(Figma: China Design system for mobile → Calendar 日历,node 24386:5262;规范见 .kiro/steering/components/calendar.md)。
// 实现“可选择区间日期”类型:从底部弹出,宽 375,顶部圆角 12;title(标题 + 关闭)、星期行、月份块、footer。
// 传 time 时为“可选择时间(区间)”类型(node 27227:24164):footer 里加 Start / End 两个时间选择(时、分两列滚轮)。
// 点第一个日期是起点,再点另一个是终点(点比起点更早的日期则重新选起点);不选直接确认 = 不限日期。
// 没有实现:单选、带描述的类型,以及节日 / 高亮标注。
// 星期文案、月份标题用英文(设计稿里就是英文)。今天之后的日期为禁用态。
// footer 按钮:Button base / primary / large / round,宽度铺满,按钮行内边距 16、间距 8(来自 timePicker 变体)。
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import Icon from './Icon.vue'

const open = defineModel({ type: Boolean, default: false })
const props = defineProps({
  start: { type: String, default: '' }, // ISO:YYYY-MM-DD
  end: { type: String, default: '' },
  startTime: { type: String, default: '00:00' }, // HH:MM,只在 time 时用
  endTime: { type: String, default: '23:59' },
  time: { type: Boolean, default: false }, // 显示时间选择
  title: { type: String, default: 'Select dates' },
  confirmText: { type: String, default: 'Confirm' },
  resetText: { type: String, default: '' }, // 传了才显示重置按钮(图稿示例只有 Confirm,重置是我加的,待确认)
  months: { type: Number, default: 2 }, // 显示到今天为止的最近几个月
})
const emit = defineEmits(['confirm'])

const ready = ref(false)
onMounted(() => { ready.value = true })

const pad = (n) => String(n).padStart(2, '0')
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`
const now = new Date()
const today = iso(now.getFullYear(), now.getMonth(), now.getDate())
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEK = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

const monthBlocks = computed(() => {
  const out = []
  for (let k = props.months - 1; k >= 0; k--) {
    const base = new Date(now.getFullYear(), now.getMonth() - k, 1)
    const y = base.getFullYear(), m = base.getMonth()
    const days = new Date(y, m + 1, 0).getDate()
    const cells = Array.from({ length: base.getDay() }, () => null)
    for (let d = 1; d <= days; d++) cells.push({ d, iso: iso(y, m, d) })
    out.push({ title: `${MONTHS[m]} ${y}`, cells })
  }
  return out
})

// 时间选择:时 00–23、分 00–59,步长 1(图稿没写范围和步长,这是我定的)
const HOURS = Array.from({ length: 24 }, (_, i) => pad(i))
const MINUTES = Array.from({ length: 60 }, (_, i) => pad(i))
const ROW = 40 // 每项 24 高 + 间距 16
const sh = ref(0), sm = ref(0), eh = ref(23), em = ref(59)
const wheels = ref({}) // 4 个滚动列的 DOM
const setWheel = (k) => (el) => { if (el) wheels.value[k] = el }
const scrollTo = () => {
  const w = wheels.value
  const map = { sh: sh.value, sm: sm.value, eh: eh.value, em: em.value }
  for (const k in map) if (w[k]) w[k].scrollTop = map[k] * ROW
}
const onWheel = (k, max) => (ev) => {
  const i = Math.min(max, Math.max(0, Math.round(ev.target.scrollTop / ROW)))
  ;({ sh, sm, eh, em })[k].value = i
}
const pickOpt = (k, i) => { const el = wheels.value[k]; if (el) el.scrollTo({ top: i * ROW, behavior: 'smooth' }) }

const s = ref('')
const e = ref('')
const content = ref(null)
const toHM = (t, h, m) => { const [a, b] = (t || '').split(':').map(Number); h.value = a || 0; m.value = b || 0 }
watch(open, (v) => {
  if (!v) return
  s.value = props.start
  e.value = props.end
  toHM(props.startTime, sh, sm)
  toHM(props.endTime, eh, em)
  nextTick(() => {
    if (content.value) content.value.scrollTop = content.value.scrollHeight
    scrollTo()
  })
})
const pick = (c) => {
  if (c.iso > today) return
  if (!s.value || e.value || c.iso < s.value) { s.value = c.iso; e.value = ''; return }
  e.value = c.iso
}
const cls = (c) => {
  if (!c) return 'empty'
  const hi = s.value || ''
  const lo = e.value || ''
  return {
    disabled: c.iso > today,
    now: c.iso === today,
    sel: c.iso === s.value || c.iso === e.value,
    start: c.iso === s.value && !!e.value && e.value !== s.value,
    end: c.iso === e.value && e.value !== s.value,
    mid: !!hi && !!lo && c.iso > hi && c.iso < lo,
  }
}
// 重置:清掉面板里的日期,时间回到 00:00 / 23:59;点 Confirm 才生效(确认空选择 = 不限日期)
const reset = () => {
  s.value = ''; e.value = ''
  sh.value = 0; sm.value = 0; eh.value = 23; em.value = 59
  nextTick(scrollTo)
}
const confirm = () => {
  const end = e.value || s.value
  let st = `${pad(sh.value)}:${pad(sm.value)}`
  let et = `${pad(eh.value)}:${pad(em.value)}`
  // 同一天且结束时间早于开始时间:两者对调(图稿没写这条规则,我定的)
  if (s.value && s.value === end && et < st) [st, et] = [et, st]
  emit('confirm', { start: s.value, end, startTime: st, endTime: et })
  open.value = false
}
const pickers = computed(() => [
  { label: 'Start', cols: [{ k: 'sh', list: HOURS, v: sh.value }, { k: 'sm', list: MINUTES, v: sm.value }] },
  { label: 'End', cols: [{ k: 'eh', list: HOURS, v: eh.value }, { k: 'em', list: MINUTES, v: em.value }] },
])
</script>

<template>
  <Teleport v-if="ready" to=".phone">
    <Transition name="cal">
      <div v-if="open" class="cal-root" @click.self="open = false">
        <div class="cal-panel">
          <div class="cal-title">
            <h3>{{ title }}</h3>
            <button class="cal-close" aria-label="Close" @click="open = false"><Icon name="close-M" :size="24" /></button>
          </div>
          <div class="cal-days"><span v-for="w in WEEK" :key="w">{{ w }}</span></div>
          <div ref="content" class="cal-content">
            <section v-for="m in monthBlocks" :key="m.title" class="cal-month">
              <h4>{{ m.title }}</h4>
              <div class="cal-table">
                <template v-for="(c, i) in m.cells" :key="i">
                  <span v-if="!c" class="cal-cell empty" />
                  <button v-else class="cal-cell" :class="cls(c)" :disabled="c.iso > today" @click="pick(c)">{{ c.d }}</button>
                </template>
              </div>
            </section>
          </div>
          <div class="cal-footer" :class="{ shadow: time }">
            <div v-if="time" class="tp-row">
              <div v-for="p in pickers" :key="p.label" class="tp">
                <div class="tp-head">{{ p.label }}</div>
                <div class="tp-body">
                  <span class="tp-indicator" />
                  <div
                    v-for="c in p.cols" :key="c.k" :ref="setWheel(c.k)" class="tp-col"
                    @scroll.passive="onWheel(c.k, c.list.length - 1)($event)"
                  >
                    <button v-for="(o, i) in c.list" :key="o" class="tp-opt" :class="{ on: i === c.v }" @click="pickOpt(c.k, i)">{{ o }}</button>
                  </div>
                  <span class="tp-mask top" />
                  <span class="tp-mask bottom" />
                </div>
              </div>
            </div>
            <div class="cal-btns">
              <button v-if="resetText" class="cal-reset" :disabled="!s" @click="reset">{{ resetText }}</button>
              <button class="cal-ok" @click="confirm">{{ confirmText }}</button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cal-root { position: absolute; inset: 0; z-index: 15; display: flex; align-items: flex-end; background: rgba(0, 0, 0, 0.5); }
.cal-panel { width: 100%; height: 668px; max-height: calc(100% - var(--status-h)); display: flex; flex-direction: column; background: var(--bg-color-container); border-radius: 12px 12px 0 0; overflow: hidden; padding-bottom: var(--home-indicator-h); color: var(--text-color-primary); }
.cal-title { position: relative; flex: none; display: flex; align-items: center; padding: 16px; }
.cal-title h3 { font-size: 18px; line-height: 26px; font-weight: 600; }
.cal-close { position: absolute; right: 16px; top: 17px; width: 24px; height: 24px; display: grid; place-items: center; color: var(--text-color-primary); }
.cal-days { flex: none; display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; padding: 0 16px; }
.cal-days span { padding: 12px 0; text-align: center; font-size: 14px; line-height: 22px; color: var(--text-color-secondary); }
.cal-content { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding-bottom: 16px; }
.cal-month { padding: 0 16px; display: flex; flex-direction: column; gap: 8px; }
.cal-month h4 { font-size: 14px; line-height: 22px; font-weight: 600; }
.cal-table { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px 4px; }
.cal-cell { position: relative; height: 60px; padding: 4px 0; border-radius: 6px; background: var(--bg-color-container); font-size: 16px; line-height: 24px; font-weight: 600; color: var(--text-color-primary); }
.cal-cell.empty { visibility: hidden; }
.cal-cell.now { color: var(--brand-color); }
.cal-cell.disabled { color: var(--text-color-disabled); }
.cal-cell.mid { background: var(--brand-color-light); border-radius: 0; }
.cal-cell.mid::before { content: ''; position: absolute; top: 0; bottom: 0; left: -2px; right: -2px; background: var(--brand-color-light); z-index: -1; }
.cal-cell.sel { background: var(--brand-color); color: var(--text-color-white); }
.cal-cell.start { border-radius: 6px 0 0 6px; }
.cal-cell.end { border-radius: 0 6px 6px 0; }
.cal-cell.start::after, .cal-cell.end::before { content: ''; position: absolute; top: 0; bottom: 0; width: 4px; background: var(--brand-color-light); }
.cal-cell.start::after { right: -4px; }
.cal-cell.end::before { left: -4px; }
.cal-cell:active { transform: none; opacity: 1; }

/* footer:时间选择 + 按钮行(timePicker 变体:白底,上方阴影 0 -2px 12px rgba(0,0,0,.04)) */
.cal-footer { position: relative; flex: none; display: flex; flex-direction: column; background: var(--bg-color-container); }
.cal-footer.shadow { box-shadow: 0 -2px 12px 0 rgba(0, 0, 0, 0.04); }
.tp-row { display: flex; }
.tp { flex: 1; min-width: 0; display: flex; flex-direction: column; padding-bottom: 16px; }
.tp-head { padding: 16px 0; text-align: center; font-size: 18px; line-height: 26px; font-weight: 600; color: var(--text-color-primary); }
.tp-body { position: relative; display: flex; padding: 0 16px; height: 104px; }
.tp-indicator { position: absolute; left: 16px; right: 16px; top: 32px; height: 40px; border-radius: 6px; background: var(--bg-color-component); }
.tp-col { position: relative; flex: 1; min-width: 0; height: 104px; overflow-y: auto; scroll-snap-type: y mandatory; scrollbar-width: none; display: flex; flex-direction: column; gap: 16px; padding: 40px 0; }
.tp-col::-webkit-scrollbar { display: none; }
.tp-opt { flex: none; height: 24px; padding: 0 8px; scroll-snap-align: center; text-align: center; font-size: 16px; line-height: 24px; font-weight: 400; color: var(--text-color-secondary); }
.tp-opt.on { font-weight: 600; color: var(--text-color-primary); }
.tp-opt:active { transform: none; opacity: 1; }
.tp-mask { position: absolute; left: 16px; right: 16px; height: 32px; pointer-events: none; }
.tp-mask.top { top: 0; background: linear-gradient(180deg, #fff 0%, rgba(255, 255, 255, 0) 100%); }
.tp-mask.bottom { bottom: 0; background: linear-gradient(0deg, #fff 0%, rgba(255, 255, 255, 0) 100%); }

/* 按钮行:内边距 16、间距 8;Button large + round(高 48、圆角 128) */
.cal-btns { display: flex; gap: 8px; padding: 16px; }
.cal-ok { flex: 1; height: 48px; padding: 12px 20px; border-radius: 128px; background: var(--brand-color); color: var(--text-color-white); font-size: 16px; line-height: 24px; font-weight: 600; }
.cal-ok:active { transform: none; background: var(--brand-color-active); opacity: 1; }
/* 重置:Button base / light / large / round(淡蓝次要按钮),按下、禁用按规范 base light */
.cal-reset { flex: 1; height: 48px; padding: 12px 20px; border-radius: 128px; background: var(--brand-color-light); color: var(--brand-color); font-size: 16px; line-height: 24px; font-weight: 600; }
.cal-reset:active { transform: none; background: var(--brand-color-light-active); color: var(--brand-color-active); opacity: 1; }
.cal-reset:disabled { background: var(--brand-color-light-disabled); color: var(--brand-color-disabled); }

.cal-enter-active, .cal-leave-active { transition: background 0.25s ease; }
.cal-enter-active .cal-panel, .cal-leave-active .cal-panel { transition: transform 0.28s cubic-bezier(0.32, 0.72, 0, 1); }
.cal-enter-from, .cal-leave-to { background: rgba(0, 0, 0, 0); }
.cal-enter-from .cal-panel, .cal-leave-to .cal-panel { transform: translateY(100%); }
</style>
