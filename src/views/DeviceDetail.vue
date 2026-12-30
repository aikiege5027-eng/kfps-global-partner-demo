<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from '../components/NavBar.vue'
import Icon from '../components/Icon.vue'
import Tag from '../components/Tag.vue'
import { deviceDetail as d, devices, events } from '../data/mock'

const route = useRoute()
const device = computed(() => devices.find((x) => x.id === route.params.id) || devices[0])

const range = ref('30 days')
const ranges = ['24 h', '7 days', '30 days']

const filter = ref('all')
const counts = computed(() => ({
  all: events.length,
  fault: events.filter((e) => e.type === 'fault').length,
  mode: events.filter((e) => e.type === 'mode').length,
}))
const shown = computed(() => (filter.value === 'all' ? events : events.filter((e) => e.type === filter.value)))

const updatedAt = ref(d.updatedAt)
const refresh = () => {
  const n = new Date()
  const p = (v) => String(v).padStart(2, '0')
  updatedAt.value = `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())} ${p(n.getHours())}:${p(n.getMinutes())}:${p(n.getSeconds())}`
}
</script>

<template>
  <NavBar title="Device Connectivity" />
  <div class="page-scroll">
    <!-- 基本信息 -->
    <section class="block base">
      <div class="head">
        <div class="thumb"><Icon name="elevator" :size="28" /></div>
        <div class="meta">
          <p class="title">{{ device.id }}｜{{ d.name }}</p>
          <div class="tags">
            <Tag theme="primary">24/7</Tag>
            <Tag theme="success">Online</Tag>
            <span class="signal"><Icon name="signal" :size="22" />{{ d.signal }}</span>
          </div>
        </div>
      </div>
      <div class="field"><label>Address</label><p>{{ d.address }}</p></div>
      <div class="field"><label>Maintenance Contract</label><p>{{ d.contract }}</p></div>
    </section>

    <!-- 实时数据 -->
    <section class="block">
      <div class="sec-head">
        <h2>Real-time Data</h2>
        <span class="time">{{ updatedAt }}</span>
        <button class="link" @click="refresh">Refresh</button>
      </div>
      <div class="grid3">
        <div class="rt"><label>Current Floor</label>
          <div class="floor"><b class="big">{{ d.realtime.floor }}</b><Icon name="arrow-up" :size="22" /></div>
          <small>{{ d.realtime.floorQueue }}</small>
        </div>
        <div class="rt"><label>Speed</label><div class="val"><b class="blue">{{ d.realtime.speed }}</b><span class="unit">m/s</span></div></div>
        <div class="rt"><label>Service Model</label><div class="icon-val"><Icon name="check-rect" :size="26" /><strong>{{ d.realtime.serviceMode }}</strong></div></div>
      </div>
      <div class="grid3">
        <div class="rt"><label>Elevator Door A</label><div class="icon-val"><Icon name="door-closed" :size="26" /><strong>{{ d.realtime.doorA }}</strong></div></div>
        <div class="rt"><label>Elevator Door B</label><div class="icon-val"><Icon name="door-open" :size="26" /><strong>{{ d.realtime.doorB }}</strong></div></div>
        <div class="rt"><label>Gate Area Status</label><div class="icon-val"><Icon name="door-area" :size="26" /><strong>{{ d.realtime.gateArea }}</strong></div></div>
      </div>
    </section>

    <!-- 设备事件 -->
    <section class="block">
      <div class="sec-head between">
        <h2>Device Event</h2>
        <div class="seg">
          <button v-for="r in ranges" :key="r" :class="{ on: range === r }" @click="range = r">{{ r }}</button>
        </div>
      </div>

      <div class="chips">
        <button :class="{ on: filter === 'all' }" @click="filter = 'all'"><span>All</span><b>{{ counts.all }}</b></button>
        <button :class="{ on: filter === 'fault' }" @click="filter = 'fault'"><span>Fault code</span><b>{{ counts.fault }}</b></button>
        <button :class="{ on: filter === 'mode' }" @click="filter = 'mode'"><span>Mode Change</span><b>{{ counts.mode }}</b></button>
      </div>

      <ul class="events">
        <li v-for="(e, i) in shown" :key="i" class="event">
          <template v-if="e.type === 'fault'">
            <div class="row">
              <strong>{{ e.code }}</strong>
              <Tag v-if="e.restored" theme="success" small>Restored</Tag>
              <span class="grow" />
              <small>{{ e.time }}</small>
            </div>
            <div class="row"><p class="grow">{{ e.text }}</p><Icon name="arrow-right" :size="22" /></div>
          </template>
          <template v-else>
            <div class="row"><strong>{{ e.code }}</strong><span class="grow" /><small>{{ e.time }}</small></div>
            <p>{{ e.text }}</p>
          </template>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.block { background: var(--bg-card); padding: 12px 16px; margin-top: 8px; display: flex; flex-direction: column; gap: 12px; }
.block:first-child { margin-top: 0; }

.head { display: flex; gap: 12px; }
.thumb { flex: none; width: 56px; height: 56px; display: grid; place-items: center; background: var(--bg-page); border-radius: var(--radius-sm); color: var(--text-secondary); }
.meta { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.title { font-size: 16px; line-height: 24px; font-weight: 500; }
.tags { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.signal { display: inline-flex; align-items: center; gap: 4px; }
.field label { display: block; font-size: 12px; line-height: 20px; color: var(--text-secondary); }
.field p { font-size: 14px; }

.sec-head { display: flex; align-items: center; gap: 12px; }
.sec-head.between { justify-content: space-between; }
h2 { font-size: 16px; line-height: 24px; font-weight: 600; }
.sec-head .time { flex: 1; font-size: 12px; color: var(--text-secondary); }
.link { color: var(--color-primary); font-size: 14px; }

.grid3 { display: flex; gap: 12px; }
.rt { flex: 1; min-height: 101px; padding: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; background: var(--bg-page); border-radius: var(--radius-sm); text-align: center; }
.rt label { font-size: 12px; color: var(--text-secondary); }
.floor { display: flex; align-items: center; color: var(--color-primary); }
.big { font-size: 28px; line-height: 34px; font-weight: 600; }
.rt small { font-size: 12px; font-weight: 600; color: var(--text-gray-3); }
.val { display: flex; align-items: baseline; gap: 2px; color: var(--color-primary); }
.val b { font-size: 28px; line-height: 34px; font-weight: 600; }
.unit { font-size: 14px; }
.icon-val { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.icon-val strong { font-size: 12px; line-height: 20px; font-weight: 600; }

.seg { display: flex; align-items: center; border-radius: 16px; }
.seg button { width: 54px; height: 22px; font-size: 10px; line-height: 16px; color: var(--text-secondary); border-radius: 12px; }
.seg button.on { background: var(--color-primary); color: #fff; font-weight: 500; border-radius: 50px; }

.chips { display: flex; gap: 9px; }
.chips button { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 16px; border: 1px solid transparent; border-radius: var(--radius-md); background: var(--color-primary-bg); color: var(--text-secondary); }
.chips button span { font-size: 12px; line-height: 16px; }
.chips button b { font-size: 14px; line-height: 19px; font-weight: 600; }
.chips button.on { border-color: var(--color-primary); color: var(--color-primary); }

.events { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.event { padding: 12px; background: var(--bg-page); border-radius: var(--radius-sm); display: flex; flex-direction: column; gap: 4px; }
.row { display: flex; align-items: center; gap: 8px; }
.grow { flex: 1; }
.event strong { font-size: 16px; line-height: 24px; font-weight: 600; }
.event small { font-size: 12px; }
</style>
