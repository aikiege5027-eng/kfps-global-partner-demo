<script setup>
import NavBar from '../components/NavBar.vue'
import Icon from '../components/Icon.vue'

const methods = [
  { key: 'bluetooth', label: 'Bluetooth', icon: 'bluetooth' },
  { key: 'wifi', label: 'Wi-Fi', icon: 'wifi' },
  { key: 'usb', label: 'USB', icon: 'usb' },
]
</script>

<template>
  <div class="hero-bg" style="height: 291px" />
  <NavBar title="Connect" transparent />
  <div class="page-scroll">
    <header class="intro">
      <h2>Connection method</h2>
      <p>Please select a connection method</p>
    </header>
    <ul class="list">
      <li v-for="m in methods" :key="m.key">
        <button class="cell">
          <Icon :name="m.icon" :size="32" />
          <span>{{ m.label }}</span>
          <Icon name="arrow-right" :size="32" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.intro { position: relative; padding: 36px 42px 0; display: flex; flex-direction: column; gap: 12px; }
h2 { font-size: 22px; line-height: 28px; font-weight: 600; color: var(--text-gray-3); }
.intro p { font-size: 15px; line-height: 20px; color: var(--text-gray-5); }
.list { position: relative; list-style: none; margin: 38px 16px 0; display: flex; flex-direction: column; gap: 24px; }
.cell { width: 100%; height: 70px; padding: 0 24px; display: flex; align-items: center; gap: 12px; background: var(--bg-blue-soft); border-radius: var(--radius-sm); color: var(--text-strong); }
.cell span { flex: 1; text-align: left; font-size: 17px; line-height: 22px; font-weight: 600; }
</style>
