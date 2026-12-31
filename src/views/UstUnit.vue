<script setup>
// UST 设备页(Unit Info)框架。检测完成后从连接进程页进入。参照 UST 原 App 的 Unit Info 页面(用户给的截图),用设计规范里的组件搭:
// - 标题栏:NavBar 居中标题,文字跟随底部选中的模块名;
// - 底部:TabBar(4 项:Unit Info / Status / Fault Log / Parameters,item=4);
// - 状态:Tag(success);按钮:Button 规范 small + round(outline / base primary + 后缀图标)。
// 目前只有 Unit Info 一页有内容框架,其余三个 Tab 先空着。数据是 UST 截图里的示例值,不是真实设备数据。
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { unit } from '../data/unit'
import { live, loadPercent, rideRunning, nav, ustSession, sessionSnaps } from '../data/sim'
import { paramCategories, snapshot } from '../data/params'
import NavBar from '../components/NavBar.vue'
import TabBar from '../components/TabBar.vue'
import Dialog from '../components/Dialog.vue'
import Tag from '../components/Tag.vue'
import ActionSheet from '../components/ActionSheet.vue'
import Calendar from '../components/Calendar.vue'
import Icon from '../components/Icon.vue'
import Collapse from '../components/Collapse.vue'

const router = useRouter()
// 断开连接:回到 UST 入口页(线缆还插着,可以再点 Detect),原地切换,不要动画
const disconnect = () => { ustSession.value = false; nav.instant = true; router.replace('/connect/ust') }
// KEN 弹窗(Dialog with Input):只输入或修改 KEN 号(8 位数字)
const kenOpen = ref(false)
const kenDraft = ref('')
const openKen = () => { kenDraft.value = unit.ken; kenOpen.value = true }
const kenValid = computed(() => /^\d{8}$/.test(kenDraft.value))
const saveKen = () => { unit.ken = kenDraft.value }
const tab = ref('unit')
const tabs = [
  { key: 'unit', label: 'Unit Info', icon: 'document-1' },
  { key: 'status', label: 'Status', icon: 'elevator-door' },
  { key: 'fault', label: 'Fault Log', icon: 'warning-triangle' },
  { key: 'params', label: 'Parameters', icon: 'control' },
]
// 标题居中,并跟随底部当前选中的模块名(Unit Info / Status / Fault Log / Parameters)
const title = computed(() => tabs.find((t) => t.key === tab.value).label)
// Fault Log:数量和 5 条记录取自 UST 截图(示例),不是真实数据;N/A 是没有下载 Parameters 时没有故障名称
const ftab = ref('all')
const dstart = ref('')
const dend = ref('')
const cleared = ref(false)
const typeOpen = ref(false)
const dateOpen = ref(false)
const clearOpen = ref(false)
// 数量取自 UST 截图(All 121 / Errors 121 / Others 0),清除后全部为 0
const typeCounts = { all: 121, errors: 121, others: 0 }
const typeItems = computed(() => [
  { key: 'all', label: 'All' },
  { key: 'errors', label: 'Errors' },
  { key: 'others', label: 'Others' },
].map((i) => ({ ...i, label: `${i.label} ${cleared.value ? 0 : typeCounts[i.key]}` })))
const faults = [
  { code: '8025', date: '27.12.2026 23:05' },
  { code: '8025', date: '27.12.2026 23:05' },
  { code: '8025', date: '26.12.2026 23:05' },
  { code: '8025', date: '26.12.2026 23:05' },
  { code: '0148', date: '26.12.2026 21:55' },
]
// 日期时间筛选:Calendar 可选择时间(区间)类型;列表里的时间是 DD.MM.YYYY HH:MM,转成 YYYY-MM-DD HH:MM 再比较
const tstart = ref('00:00')
const tend = ref('23:59')
const toIso = (d) => `${d.slice(6, 10)}-${d.slice(3, 5)}-${d.slice(0, 2)} ${d.slice(11, 16)}`
const short = (iso) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}`
const onDate = ({ start, end, startTime, endTime }) => { dstart.value = start; dend.value = end; tstart.value = startTime; tend.value = endTime }
const typeLabel = computed(() => typeItems.value.find((i) => i.key === ftab.value).label)
// 按钮文字:月.日 + 时间到分钟,不带年份(放不下时截断,待定)
const dateLabel = computed(() => {
  if (!dstart.value) return 'All dates'
  return `${short(dstart.value)} ${tstart.value} – ${short(dend.value)} ${tend.value}`
})
const shownFaults = computed(() => {
  if (cleared.value || ftab.value === 'others') return []
  const lo = `${dstart.value} ${tstart.value}`, hi = `${dend.value} ${tend.value}`
  return faults.filter((f) => !dstart.value || (toIso(f.date) >= lo && toIso(f.date) <= hi))
})
// Parameters:empty(未下载)→ 点主按钮 → 确认电梯空闲 Dialog → loading → ready(参数列表,分类可展开)
const pstate = ref('empty')
const idleOpen = ref(false)
const busyOpen = ref(false) // 电梯正在运行(模拟乘梯进行中)时,不能下载
// 参数分类:Collapse 手风琴式(同时只展开一个),默认全部收起
const openCat = ref([])
const catItems = paramCategories.map((c) => ({ key: c.key, title: c.title }))
const catOf = (k) => paramCategories.find((c) => c.key === k)
// 快照历史:每次下载存一份,按时间先后排列;idx 是当前正在看的那一份。
// 参数内容目前每份都一样(示例数据),只有下载时间不同;真实数据里每份是下载那一刻的设备状态。
// 保存:按 KEN 存在本机 localStorage(kfps.ust.snaps.<KEN>),断开再连同一个 KEN 还能看到。
// 没有 KEN 时只在这次连接期间保留(sessionSnaps),断开或拔线就清空;之后补填 KEN,已下载的这些会存到这个 KEN 下。
// 修改 KEN 时切换成新 KEN 的历史,旧 KEN 的快照仍留在旧 KEN 下。
const SNAP_KEY = (ken) => `kfps.ust.snaps.${ken}`
const loadSnaps = (ken) => { try { return JSON.parse(localStorage.getItem(SNAP_KEY(ken)) || '[]') } catch { return [] } }
const saveSnaps = () => {
  if (!unit.ken) { sessionSnaps.value = [...snaps.value]; return }
  try { localStorage.setItem(SNAP_KEY(unit.ken), JSON.stringify(snaps.value)) } catch { /* 忽略 */ }
}
const snaps = ref(unit.ken ? loadSnaps(unit.ken) : [...sessionSnaps.value])
const idx = ref(Math.max(0, snaps.value.length - 1))
if (snaps.value.length) pstate.value = 'ready'
watch(() => unit.ken, (ken, old) => {
  if (!ken) return
  const saved = loadSnaps(ken)
  // 之前没有 KEN 时下载的快照,并入这个 KEN(按时间先后)
  snaps.value = old ? saved : [...saved, ...snaps.value]
  idx.value = Math.max(0, snaps.value.length - 1)
  pstate.value = snaps.value.length ? 'ready' : 'empty'
  sessionSnaps.value = []
  saveSnaps()
})
const loading = ref(false) // 已有快照时再次下载:当前这份照常显示,只在时间行提示
const listOpen = ref(false)
const p2 = (n) => String(n).padStart(2, '0')
const stamp = (d) => `${p2(d.getDate())}.${p2(d.getMonth() + 1)}.${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`
const startDownload = () => {
  if (snaps.value.length) loading.value = true
  else pstate.value = 'loading'
  setTimeout(() => {
    snaps.value.push({ time: stamp(new Date()) })
    idx.value = snaps.value.length - 1
    saveSnaps()
    loading.value = false
    pstate.value = 'ready'
  }, 1200)
}
const askDownload = () => { if (loading.value) return; rideRunning.value ? (busyOpen.value = true) : (idleOpen.value = true) }
const cur = computed(() => snaps.value[idx.value])
const snapItems = computed(() => snaps.value.map((x, i) => ({
  label: i === snaps.value.length - 1 ? `${x.time} · Latest` : x.time,
  tone: i === idx.value ? 'primary' : 'default',
  i,
})).reverse())
const clamp = { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 3 }
// 门状态 → 图标(规范图标库):closed 双门、opening / closing 带向外 / 向内箭头、open 门全开
const doorIcon = { closed: 'elevator-door-closed', opening: 'elevator-door-opening2', open: 'elevator-door-open', closing: 'elevator-door-closing2' }
const control = [
  { k: 'Manufacturer', v: 'Schindler' },
  { k: 'Type', v: 'SC1' },
  { k: 'Software Version', v: '12.2 (GCIO)' },
  { k: 'Trip Count', v: '161,101' },
]
</script>

<template>
  <NavBar :title="title" back-to="/connect">
    <template #right>
      <button class="hdr-btn" aria-label="Disconnect" @click="disconnect"><Icon name="link-unlink" :size="24" /></button>
    </template>
  </NavBar>
  <div class="page-scroll">
    <!-- 顶部状态行:KEN + Add / 编辑,右侧连接状态。四个标签页都显示(KEN 是这台设备的唯一标识) -->
    <div class="bar">
      <span class="ken">KEN</span>
      <!-- 还没有 KEN:显示 Add 按钮;填好之后:显示 KEN 号(常规字重),号码右边一个蓝色编辑图标,点它再次修改 -->
      <button v-if="!unit.ken" class="pill outline" @click="openKen"><Icon name="add-circle-filled" :size="18" />Add</button>
      <template v-else>
        <span class="ken-no">{{ unit.ken }}</span>
        <button class="ken-edit" aria-label="Edit KEN" @click="openKen"><Icon name="edit" :size="20" /></button>
      </template>
      <span class="grow" />
      <span class="status"><i class="dot" />Connected</span>
    </div>
    <template v-if="tab === 'unit'">
      <section class="card">
        <header>
          <h3>Equipment Info</h3>
          <button class="pill primary" @click="router.push('/connect/ust/unit/edit')"><Icon name="edit" :size="18" />Edit</button>
        </header>
        <!-- 字段名在左、值在右(和下面 Control System 一致);标签列定宽 100,值列靠右、长文本最多 3 行,超出省略;没填的值用灰色 -->
        <dl class="kv wide">
          <div><dt>KEN</dt><dd :class="{ empty: !unit.ken }" :style="clamp">{{ unit.ken || 'Not provided' }}</dd></div>
          <div><dt>Address</dt><dd :class="{ empty: !unit.address }" :style="clamp">{{ unit.address || 'Not provided' }}</dd></div>
          <div><dt>Location Note</dt><dd :class="{ empty: !unit.note }" :style="clamp">{{ unit.note || 'Not provided' }}</dd></div>
        </dl>
      </section>

      <section class="card next">
        <header><h3>Control System</h3></header>
        <dl class="kv">
          <div v-for="r in control" :key="r.k"><dt>{{ r.k }}</dt><dd>{{ r.v }}</dd></div>
        </dl>
        <p class="tip"><Icon name="info-filled" :size="22" />To get the SMLCD login password, download Parameters and open the System group.</p>
      </section>
    </template>

    <!-- Status 标签页:Live Data 卡片(数据是 UST 截图里的示例值,不是真实数据) -->
    <template v-else-if="tab === 'status'">
      <section class="card">
        <header><h3>Live Data</h3></header>
        <div class="grid">
          <div class="tile"><span class="cap">Elevator mode</span><b class="big" :class="{ long: live.mode.length > 3 }">{{ live.mode }}</b></div>
          <div class="tile"><span class="cap">Car position</span><b class="val">{{ live.label }} <i>[{{ live.phys }}]</i><span v-if="live.dir" class="dir" :class="live.dir"><Icon :name="live.dir === 'up' ? 'arrow-up-kone' : 'arrow-down-kone'" :size="24" /></span></b></div>
          <div class="tile"><span class="cap">Door 1</span><b class="val">{{ live.door.toUpperCase() }}<Icon :name="doorIcon[live.door]" :size="24" class="door" /></b></div>
          <div class="tile"><span class="cap">Door 2</span><b class="val">–</b></div>
          <div class="tile"><span class="cap">Speed</span><b class="val base">{{ live.speed.toFixed(2) }}<u>m/s</u></b></div>
          <div class="tile"><span class="cap">Load</span><b class="val base">{{ loadPercent() }}<u>%</u><i>[{{ Math.round(live.kg) }} kg]</i></b></div>
        </div>
        <!-- NoticeBar 公告栏 warning 主题(components/noticebar.md):背景 warning-color-light,图标 warning-circle-filled -->
        <p class="notice warn"><Icon name="warning-circle-filled" :size="22" />Floor names and an accurate load % need a Parameters download first.</p>
        <!-- 卡片底部整行铺满的胶囊按钮:Button 规范 outline + primary + medium + rectangle(高 40,内边距 8 16,圆角 6,H7 16/Semibold,图标 20),后面是图标库的 elevator-button(电梯按钮) -->
        <button class="call">Elevator Call<Icon name="elevator-button" :size="20" /></button>
      </section>
    </template>

    <!-- Fault Log 标签页(按 UST 原版:更新时间、All / Errors / Others 分类、刷新和导出、故障列表) -->
    <template v-else-if="tab === 'fault'">
      <div class="urow">
        <button class="updated" aria-label="Refresh fault log"><Icon name="refresh-1" :size="18" />Last updated: just now</button>
        <div class="cbtns">
          <button class="cbtn" aria-label="Share fault log"><Icon name="share" :size="16" /></button>
          <button class="cbtn" aria-label="Clear all fault logs" @click="clearOpen = true"><Icon name="delete" :size="16" /></button>
        </div>
      </div>
      <section class="card fault">
        <div class="ftop">
          <button class="chip" :class="{ on: ftab !== 'all' }" @click="typeOpen = true"><span>{{ typeLabel }}</span><Icon name="chevron-down" :size="16" /></button>
          <button class="chip" :class="{ on: !!dstart }" @click="dateOpen = true"><span class="clip">{{ dateLabel }}</span><Icon name="chevron-down" :size="16" /></button>
        </div>
        <ul class="flist">
          <li v-for="(f, i) in shownFaults" :key="i" class="fitem">
            <div class="fmain">
              <p class="fcode"><b>{{ f.code }}</b><span>N/A</span></p>
              <p class="fmeta"><Tag theme="danger"><i class="edot" />Error</Tag><span>{{ f.date }}</span></p>
            </div>
            <Icon class="fnext" name="chevron-right" :size="20" />
          </li>
        </ul>
        <p v-if="!shownFaults.length" class="fempty">No records</p>
      </section>
    </template>

    <!-- Parameters 标签页(还没下载过数据的默认状态):页面中间一个主按钮,提示去下载数据。
         按钮:Button 规范 base + primary + large + rectangle,通栏铺满(高 48,内边距 12 20,H7 16/Semibold,前缀图标 22);文案是你定的,取自 UST 原 App(No saved snapshots yet. 是它的 History 空状态) -->
    <template v-else>
      <div v-if="pstate !== 'ready'" class="pempty">
        <button class="pbtn" :disabled="pstate === 'loading'" @click="askDownload"><Icon name="download" :size="22" />{{ pstate === 'loading' ? 'Downloading…' : 'Download the latest data' }}</button>
        <p>No saved snapshots yet.</p>
      </div>
      <!-- 骨架:只读提示 + 快照时间行 + 分类折叠列表。折叠列表是自写的简易版(规范里 Collapse 还没写入),待补 -->
      <template v-else>
        <p class="notice warn"><Icon name="warning-circle-filled" :size="22" /><span><b>Read-only:</b> some configuration may be still hidden, depending on locking state.</span></p>
        <div class="snap">
          <span class="snapnav">
            <button class="sn" :disabled="idx === 0" aria-label="Previous snapshot" @click="idx--"><Icon name="chevron-left" :size="14" /></button>
            <button class="stime" aria-label="All snapshots" @click="listOpen = true">{{ loading ? 'Downloading…' : cur.time }}</button>
            <button class="sn" :disabled="idx === snaps.length - 1" aria-label="Next snapshot" @click="idx++"><Icon name="chevron-right" :size="14" /></button>
          </span>
          <span class="cbtns">
            <button class="cbtn" :disabled="loading" aria-label="Download the latest data" @click="askDownload"><Icon name="download" :size="16" /></button>
            <button class="cbtn snapshare" aria-label="Share snapshot"><Icon name="share" :size="16" /></button>
          </span>
        </div>
        <!-- 每个参数分类一张卡片(Collapse 卡片样式,一张卡只有一个面板);共用同一个展开状态,所以仍是手风琴式 -->
        <div class="cats">
        <Collapse v-for="c in catItems" :key="c.key" v-model="openCat" class="pcat" :items="[c]" theme="card" :icon-size="20" accordion>
          <template #default="{ item }">
            <p v-if="!catOf(item.key).items.length" class="cnone">No sample data</p>
            <template v-for="(it, i) in catOf(item.key).items" :key="i">
              <div v-if="it.group" class="pgroup">
                <p class="gname">{{ it.group }}</p>
                <div v-for="(sub, j) in it.items" :key="j" class="prow sub"><span>{{ sub.name }}</span><b>{{ sub.value }}</b></div>
              </div>
              <div v-else class="prow"><span>{{ it.name }}</span><b>{{ it.value }}</b></div>
            </template>
          </template>
        </Collapse>
        </div>
      </template>
    </template>
  </div>
  <TabBar v-model="tab" :items="tabs" />
  <Dialog v-model="idleOpen" button-theme="base" title="Confirm the elevator is idle" content="For passenger safety, download data only while the elevator is idle: the car is stopped and not serving any calls." cancel-text="Cancel" confirm-text="Download" @confirm="startDownload" />
  <ActionSheet v-model="listOpen" :description="unit.ken ? `Downloaded snapshots · KEN ${unit.ken}` : 'Downloaded snapshots · Add a KEN to keep them after disconnecting'" cancel cancel-text="Cancel" :items="snapItems" @select="(it) => (idx = it.i)" />
  <Dialog v-model="busyOpen" button-theme="base" :show-cancel="false" title="Elevator is running" content="The elevator is currently running. This operation is not available." confirm-text="OK" />
  <ActionSheet v-model="typeOpen" cancel cancel-text="Cancel" :items="typeItems" @select="(it) => (ftab = it.key)" />
  <Calendar v-model="dateOpen" time :start="dstart" :end="dend" :start-time="tstart" :end-time="tend" title="Select dates" reset-text="Reset" @confirm="onDate" />
  <Dialog v-model="clearOpen" title="Clear all fault logs?" content="All fault records will be removed from this unit." confirm-text="Clear" @confirm="cleared = true" />
  <Dialog
    v-model="kenOpen" v-model:input-value="kenDraft" input :title="unit.ken ? 'Edit KEN' : 'Add KEN'" content="Enter the 8-digit KEN"
    input-placeholder="12345678" :input-maxlength="8" inputmode="numeric" :confirm-disabled="!kenValid" @confirm="saveKen"
  />
</template>

<style scoped>
.page-scroll { padding: 12px 16px calc(var(--tabbar-h) + var(--home-indicator-h) + 16px) !important; display: flex; flex-direction: column; gap: 16px; }
.bar { display: flex; align-items: center; gap: 8px; }
.ken { font-size: 16px; line-height: 24px; font-weight: 600; color: var(--text-color-primary); }
/* 连接状态:绿色圆点(8,--success-color)+ 文字 Body 14/Regular,沿用 UST 原 App 的样式 */
.status { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; line-height: 22px; color: var(--text-color-primary); }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--success-color); }
.ken-no { font-size: 16px; line-height: 24px; font-weight: 400; color: var(--text-color-primary); }
.ken-edit { width: 24px; height: 24px; display: grid; place-items: center; margin-left: -4px; color: var(--brand-color); }
.grow { flex: 1; }

/* 卡片:白底 --bg-color-container,圆角 --radius-lg;内边距 16;外面一圈 1px 的 --component-stroke 描边,让白卡片和浅灰页面底(--bg-color-page)分开 */
.card { padding: 16px; border: 1px solid var(--component-stroke); border-radius: var(--radius-lg); background: var(--bg-color-container); display: flex; flex-direction: column; gap: 12px; }
.card header { display: flex; align-items: center; justify-content: space-between; min-height: 32px; }
/* Unit Info 两张卡片之间:间距 8(页面默认 16,收紧,和 Parameters 的卡片间距一致) */
.card.next { margin-top: -8px; }
.card h3 { font-size: 16px; line-height: 24px; font-weight: 600; color: var(--text-color-primary); }
.kv { display: flex; flex-direction: column; gap: 4px; }
.kv div { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; font-size: 14px; line-height: 22px; }
.kv dt { color: var(--text-color-secondary); }
.kv dd { color: var(--text-color-primary); }
.kv.wide { gap: 8px; }
.kv.wide dt { flex: none; width: 100px; }
.kv.wide dd { flex: 0 1 auto; min-width: 0; margin-left: auto; text-align: left; overflow-wrap: anywhere; overflow: hidden; }
/* 值列整体靠右:短值贴右边;长值撑满值列后换行、行内左对齐(右对齐的多行文字在 Chrome 里截断时省略号会被切掉)。最多 3 行:-webkit-box / line-clamp 写在样式表里会被构建工具改掉,所以用模板里的内联样式(见 clamp) */
.kv dd.empty { color: var(--text-color-placeholder); }
/* 提示:NoticeBar 公告栏 default 主题 + 前置图标(components/noticebar.md):背景 brand-color-light,内边距 13 16,间距 8,图标 22,文字 Body 14/Regular text-color-primary。圆角 6 是页面自己加的(组件库是通栏或卡片顶部样式) */
.tip { display: flex; align-items: flex-start; gap: 8px; padding: 13px 16px; border-radius: var(--radius-md); background: var(--brand-color-light); font-size: 14px; line-height: 22px; color: var(--text-color-primary); }
.tip :deep(.fig-icon) { flex: none; color: var(--brand-color); }

/* 胶囊按钮:Button 规范 extraSmall + round + 图标(高 28,内边距 3 8,Body 14/Medium,图标 18);Add / Edit / Elevator Call 三个统一高 28 */
.pill { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 3px 10px 3px 8px; border-radius: 128px; font-size: 14px; line-height: 22px; font-weight: 500; }
/* Add:描边胶囊(Button 规范 outline + primary + small + round),图标在前、文字在后 */
.pill.outline { border: 1px solid var(--brand-color); color: var(--brand-color); background: var(--bg-color-container); }
.pill.primary { background: var(--brand-color); color: var(--text-color-white); }
.pill:active { opacity: 1; transform: none; }
/* 按下态改用 Button 规范的 active 颜色,不做缩放 / 透明 */
.pill.outline:active { border-color: var(--brand-color-active); color: var(--brand-color-active); background: var(--bg-color-container-active); }
.pill.primary:active { background: var(--brand-color-active); }
.tile { padding: 12px 16px; border-radius: var(--radius-md); background: var(--bg-color-secondarycontainer); display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.tile.row { flex-direction: row; align-items: center; justify-content: space-between; gap: 12px; }
.tile.row > div { display: flex; flex-direction: column; gap: 4px; }
.cap { font-size: 12px; line-height: 20px; color: var(--text-color-secondary); text-transform: uppercase; letter-spacing: 0.02em; }
.val { font-size: 18px; line-height: 26px; font-weight: 600; color: var(--text-color-primary); display: flex; align-items: center; gap: 4px; }
/* 运行方向箭头:下行时从上方透明度 0 渐显、慢慢往下移,到下方再渐隐到 0,循环到运行结束;上行时从下方往上,同样渐显再渐隐 */
.dir { display: inline-flex; color: var(--brand-color); animation: arrow-down 1.4s ease-in-out infinite; }
.dir.up { animation-name: arrow-up; }
@keyframes arrow-down { 0% { opacity: 0; transform: translateY(-7px); } 35% { opacity: 1; } 65% { opacity: 1; } 100% { opacity: 0; transform: translateY(7px); } }
@keyframes arrow-up { 0% { opacity: 0; transform: translateY(7px); } 35% { opacity: 1; } 65% { opacity: 1; } 100% { opacity: 0; transform: translateY(-7px); } }
@media (prefers-reduced-motion: reduce) { .dir { animation: none; } }
.val.base { align-items: baseline; }
.val.base i { font-size: 16px; } /* 载重后面的 [66 kg] 比主数字小一档:H7 16/Regular */
.val i { font-style: normal; font-weight: 400; color: var(--text-color-secondary); }
.val u { text-decoration: none; font-size: 12px; font-weight: 600; color: var(--text-color-secondary); }
.big { font-size: 18px; line-height: 26px; font-weight: 600; color: var(--text-color-primary); } /* 和其他值(CLOSED、速度、载重、车位置)同一档:H6 18/Semibold */
/* 模式名称较长时:最多 2 行,超出省略 */
.big.long { overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.door { color: var(--brand-color); }
.rule { border: 0; border-top: 1px solid var(--component-stroke); margin: 0; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
/* Elevator Call:Button 规范 outline + primary + medium + rectangle(圆角 6),宽度铺满卡片 */
.call { margin-top: 12px; display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; height: 40px; padding: 8px 16px; border: 1px solid var(--brand-color); border-radius: 6px; background: var(--bg-color-container); font-size: 16px; line-height: 24px; font-weight: 600; color: var(--brand-color); }
.call:active { opacity: 0.85; transform: none; }
.notice { display: flex; align-items: flex-start; gap: 8px; padding: 13px 16px; border-radius: var(--radius-md); font-size: 14px; line-height: 22px; color: var(--text-color-primary); }
.notice.warn { background: var(--warning-color-light); }
.notice.warn :deep(.fig-icon) { flex: none; color: var(--warning-color); }
/* Parameters 默认状态 */
.pempty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding-bottom: 48px; }
.pbtn { width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 4px; height: 48px; padding: 12px 20px; border-radius: 6px; background: var(--brand-color); color: var(--text-color-white); font-size: 16px; line-height: 24px; font-weight: 600; }
.pbtn:active { transform: none; background: var(--brand-color-active); opacity: 1; }
.pempty p { max-width: 240px; align-self: center; text-align: center; font-size: 14px; line-height: 22px; color: var(--text-color-placeholder); }
/* 快照时间行 */
.snap { flex: none; display: flex; align-items: center; justify-content: space-between; }
.snapnav { display: inline-flex; align-items: center; gap: 8px; font-size: 16px; line-height: 24px; color: var(--text-color-primary); }
.snapnav b { font-weight: 600; }
/* 时间:点开快照列表 */
.stime { font-size: 16px; line-height: 24px; font-weight: 600; color: var(--text-color-primary); white-space: nowrap; }
.stime:active { transform: none; opacity: 1; color: var(--brand-color-active); }
.cbtn:disabled { background: var(--bg-color-component-disabled); color: var(--text-color-disabled); }
/* 上一个 / 下一个快照:实心圆按钮 20×20,图标 14(规范里没有:Button 最小的仅图标按钮是 extraSmall 28×28,图标 18)。
   颜色按 Button base / primary:可点为蓝底白图标,按下为 active 色,到头时为禁用态:灰色线框(1px --component-border、白底、图标 --text-color-disabled) */
.sn { width: 20px; height: 20px; display: grid; place-items: center; border-radius: 50%; background: var(--brand-color); color: var(--text-color-white); }
.sn:active:not(:disabled) { background: var(--brand-color-active); }
.sn:disabled { border: 1px solid var(--component-border); background: var(--bg-color-container); color: var(--text-color-disabled); }
.sn:active { transform: none; opacity: 1; }
.snapshare { width: 32px; height: 32px; }
/* 分类折叠卡片 */
/* 参数分类卡片列表:卡片间距 8(原来跟随页面 16,收紧);flex: none 防止在滚动容器里被压缩 */
.cats { flex: none; display: flex; flex-direction: column; gap: 8px; margin-top: -8px; }
/* 参数分类卡片:在 Collapse 卡片样式上按本页其他卡片加描边(1px --component-stroke、圆角 --radius-lg);
   分类名加粗(Semibold),箭头小一档(20)、颜色淡一档(--text-color-secondary)。这三处是相对组件库的调整 */
.pcat { border: 1px solid var(--component-stroke); border-radius: var(--radius-lg); }
.pcat :deep(.title) { font-weight: 600; }
/* 标题行上下内边距 16 → 12(行高 48,组件规范是 56),收紧 */
.pcat :deep(.head) { padding-top: 12px; padding-bottom: 12px; }
.pcat :deep(.chev) { color: var(--text-color-secondary); }
/* 参数行(Collapse 的自定义内容):名称在左(--text-color-secondary,Regular)、值在右(--text-color-primary,Regular),Body 14;
   行间距沿用 Collapse 内容区的 15。子组(如 HCDoorOpExit 1):组名 Body 14/Semibold 次要色,组内条目缩进 16 */
.prow { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; font-size: 14px; line-height: 22px; }
.prow span { min-width: 0; color: var(--text-color-secondary); }
.prow b { flex: none; font-weight: 400; color: var(--text-color-primary); white-space: nowrap; }
.pgroup { display: flex; flex-direction: column; gap: 15px; }
.pgroup .gname { font-size: 14px; line-height: 22px; font-weight: 600; color: var(--text-color-secondary); }
.prow.sub { padding-left: 16px; }
.cnone { font-size: 14px; line-height: 22px; color: var(--text-color-placeholder); }
/* Fault Log */
/* 更新时间:普通文案提示,Body 14/Regular,颜色 text-color-secondary,前面一个 16 的时钟图标 */
.urow { flex: none; display: flex; align-items: center; justify-content: space-between; margin-bottom: -8px; }
/* 刷新按钮:Button outline / default / small / round + 前缀图标(高 32、内边距 5px 12px、图标 18、间距 4) */
.updated { display: inline-flex; align-items: center; gap: 4px; height: 32px; padding: 5px 12px; border: 1px solid var(--component-border); border-radius: 128px; background: var(--bg-color-container); color: var(--text-color-primary); font-size: 14px; line-height: 22px; font-weight: 500; white-space: nowrap; }
.card.fault { padding-top: 0; gap: 0; }
.card.fault:active { transform: none; opacity: 1; }
.card.fault .flist { margin-top: 16px; }
.ftop { display: flex; align-items: center; gap: 8px; padding-top: 16px; }
/* 筛选按钮:Button 规范 outline + default + extraSmall + round(高 28,内边距 3 8,Body 14/Medium) */
.chip { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 3px 8px; border: none; border-radius: 128px; background: var(--bg-color-component); color: var(--text-color-primary); font-size: 14px; line-height: 22px; font-weight: 500; white-space: nowrap; }
.cbtn { flex: none; }
.chip { min-width: 0; }
.chip:first-child { flex: none; }
.chip .clip { overflow: hidden; text-overflow: ellipsis; }
.chip:active { transform: none; opacity: 1; }
/* 已设置筛选条件:淡蓝底 + 品牌色文字(同 Button base / light 的颜色) */
.chip.on { background: var(--brand-color-light); color: var(--brand-color); }
.hdr-btn { margin: 12px 0 0 12px; width: 24px; height: 24px; display: grid; place-items: center; color: var(--text-color-primary); }
/* 圆形图标按钮:Button 规范 outline + default + small + circle(32×32,图标 18) */
.cbtns { display: flex; gap: 8px; }
.cbtn { width: 32px; height: 32px; display: grid; place-items: center; border: 1px solid var(--component-border); border-radius: 50%; background: var(--bg-color-container); color: var(--text-color-primary); }
.flist { list-style: none; display: flex; flex-direction: column; gap: 12px; margin-top: 4px; }
.fitem { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 12px 12px 16px; border-radius: var(--radius-lg); background: var(--bg-color-secondarycontainer); color: var(--text-color-primary); }
.fmain { display: flex; flex-direction: column; gap: 4px; }
/* 箭头:20×20,次要文字色,在卡片内垂直居中 */
.fitem :deep(.fnext) { color: var(--text-color-secondary); }
.fcode { display: flex; gap: 8px; font-size: 16px; line-height: 24px; font-weight: 600; }
.fcode span { color: var(--text-color-secondary); }
.fmeta { display: flex; align-items: center; gap: 12px; font-size: 14px; line-height: 22px; color: var(--text-color-secondary); }
/* Error 标签:比 Tag 规范 medium(内边距 2 8、行高 20)再收紧到内边距 0 6、行高 18,总高 20(规范里没有这个组合) */
.fmeta :deep(.tag) { padding: 0 6px; line-height: 18px; }
.edot { display: inline-block; width: 6px; height: 6px; margin-right: 4px; border-radius: 50%; background: var(--error-color); }
.fempty { padding: 32px 0; text-align: center; font-size: 14px; line-height: 22px; color: var(--text-color-placeholder); }
</style>
