// 演示用的模拟状态:左侧“模拟操作”面板控制,页面读取。
// cableConnected:线下是否已插入线缆(UST 页面据此显示绿色对勾、启用 Detect 按钮)。
// live + 乘梯场景:模拟一个乘客乘梯,Status 页的 Live Data 跟着变化。
import { ref, reactive, watch } from 'vue'

export const cableConnected = ref(false)
// ustSession:UST 已连上设备(检测完成)。从设备页点返回回到 KFPS 连接页时保留;
// 再次进入 UST 时线缆还插着,就跳过 Detect 直接进设备页。点断开或拔出线缆时清除。
export const ustSession = ref(false)
// 没填 KEN 时下载的参数快照:只在这次连接期间保留(返回连接页再进来还在),连接结束就清空
export const sessionSnaps = ref([])
watch(ustSession, (on) => { if (!on) sessionSnaps.value = [] })
// 下一次路由跳转不要动画(拔出线缆、断开连接时原地切换)
export const nav = { instant: false }

// —— 乘梯场景 ——
// 这台梯:物理楼层 2 层,楼层标签 -1(物理 1 层)和 1(物理 2 层),单门。乘客约 66 kg。
// 额定载重 1000 kg 是我假设的(用来把 kg 换算成百分比),不是真实数据。
const RATED_KG = 1000
const PASSENGER_KG = 66
const MAX_SPEED = 0.95 // m/s,0 到 1 以内

export const live = reactive({
  mode: 'N',
  label: '1', // 楼层标签
  phys: '2', // 物理楼层
  dir: '', // '' | 'up' | 'down'
  door: 'closed', // opening | open | closing | closed
  speed: 0,
  kg: 0,
})
export const loadPercent = () => Math.round((live.kg / RATED_KG) * 100)
export const rideRunning = ref(false)

// 速度和载重不是逐帧连续刷新,而是隔一段时间“跳”一次(0 → 0.21 → 0.48 → 0.86 …),看起来更像真实设备的采样。
const SAMPLE_MS = 600
const last = {}
const sampled = (key, value, force = false) => {
  const now = performance.now()
  if (force || last[key] === undefined || now - last[key] >= SAMPLE_MS) {
    live[key] = value
    last[key] = now
  }
}
const smooth = (p) => (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p))
const travel = (dir, label, phys) => ({
  d: 3600,
  run: (p) => { live.dir = dir; sampled('speed', Math.round(MAX_SPEED * Math.sin(Math.PI * p) * 100) / 100) }, // 由慢到快再减速,最大不超过 0.95
  end: () => { sampled('speed', 0, true); live.dir = ''; live.label = label; live.phys = phys },
})
const door = (state, d) => ({ d, run: () => { live.door = state } })
const load = (from, to, d) => ({ d, run: (p) => { live.door = 'open'; sampled('kg', Math.round(from + (to - from) * smooth(p))) }, end: () => sampled('kg', to, true) })

// 时间线(毫秒):电梯在 1 楼,乘客在 -1 楼呼梯 → 下行到 -1 → 开门 → 乘客进入(载重逐渐上升)→ 关门 → 上行到 1 → 开门 → 乘客离开(载重逐渐下降)→ 关门
const buildPhases = () => [
  { d: 600 },
  travel('down', '-1', '1'),
  door('opening', 2200),
  door('open', 800),
  load(0, PASSENGER_KG, 2800),
  door('closing', 2200),
  door('closed', 600),
  travel('up', '1', '2'),
  door('opening', 2200),
  door('open', 600),
  load(PASSENGER_KG, 0, 2800),
  door('closing', 2200),
  door('closed', 600),
]

let raf = 0
let phases = []
let idx = 0
let startT = 0
const tick = (now) => {
  const ph = phases[idx]
  const p = Math.min(1, (now - startT) / ph.d)
  if (ph.run) ph.run(p)
  if (p >= 1) {
    if (ph.end) ph.end()
    idx += 1
    startT = now
    if (idx >= phases.length) { rideRunning.value = false; return }
  }
  raf = requestAnimationFrame(tick)
}

export const resetRide = () => {
  cancelAnimationFrame(raf)
  rideRunning.value = false
  for (const k of Object.keys(last)) delete last[k]
  Object.assign(live, { mode: 'N', label: '1', phys: '2', dir: '', door: 'closed', speed: 0, kg: 0 })
}
export const startRide = () => {
  resetRide()
  phases = buildPhases()
  idx = 0
  startT = performance.now()
  rideRunning.value = true
  raf = requestAnimationFrame(tick)
}
