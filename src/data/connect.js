// Connect 页内容,取自实际 App 录屏/截图(Ver 3.17.0):设备类别 4 项,工具管理 15 项。
// 工具的 icon:box=彩色方块图标(Figma 导出),glyph=单色图标(规范图标库,颜色用 tone)。
// 标题和说明文字照实际 App(例如“Site Manager 授权”的说明文字实际上就是同一句)。
import tRemote from '../assets/connect/t-remote.svg'
import tRepair from '../assets/connect/t-repair.svg'
import tVisit from '../assets/connect/t-visit.svg'
import tDowngrade from '../assets/connect/t-downgrade.svg'
import tSite from '../assets/connect/t-site.svg'
import tEasy from '../assets/connect/t-easy.svg'
import tMore from '../assets/connect/t-more.svg'

import { ref, computed } from 'vue'

export const elevatorTypes = [
  { key: 'kce', typeKey: 'kce', iconKey: 'single', to: '/connect/method' },
  { key: 'group', typeKey: 'group', iconKey: 'group', tight: true },
  { key: 'lce', typeKey: 'lce', iconKey: 'lce' },
  { key: 'escalator', typeKey: 'escalator', iconKey: 'escalator' },
]

export const tools = [
  { key: 'remote', hasDesc: true, box: tRemote },
  { key: 'repair', hasDesc: true, box: tRepair },
  { key: 'visit', hasDesc: true, box: tVisit },
  { key: 'downgrade', hasDesc: true, box: tDowngrade },
  { key: 'group-oneclick', glyph: 'click-filled2', tone: 'purple' },
  { key: 'site', hasDesc: true, box: tSite },
  { key: 'quick', hasDesc: true, box: tEasy },
  { key: 'sml', glyph: 'internet-filled', tone: 'orange' },
  { key: 'connector', glyph: 'usb-filled', tone: 'blue' },
  { key: 'kone4g', glyph: 'click-filled2', tone: 'purple' },
  { key: 'kie601', glyph: 'escalator1-filled', tone: 'blue' },
  { key: 'cert', glyph: 'bookmark-filled', tone: 'green' },
  { key: 'ic', glyph: 'card-filled', tone: 'blue' },
  { key: 'intercom', glyph: 'click-filled2', tone: 'purple' },
  { key: 'more', hasDesc: true, box: tMore },
]

// 工具顺序:由“功能排序”页拖动调整,保存在 localStorage,连接页按这个顺序显示。
const STORAGE_KEY = 'kfps.toolOrder'
const defaultOrder = tools.map((t) => t.key)
const loadOrder = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (Array.isArray(saved)) {
      // 去掉已不存在的,补上新增的
      const valid = saved.filter((k) => defaultOrder.includes(k))
      return [...valid, ...defaultOrder.filter((k) => !valid.includes(k))]
    }
  } catch { /* 忽略 */ }
  return [...defaultOrder]
}
export const toolOrder = ref(loadOrder())
export const orderedTools = computed(() => toolOrder.value.map((k) => tools.find((t) => t.key === k)))
export const saveToolOrder = (keys) => {
  toolOrder.value = [...keys]
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(keys)) } catch { /* 忽略 */ }
}
export const resetToolOrder = () => saveToolOrder(defaultOrder)
