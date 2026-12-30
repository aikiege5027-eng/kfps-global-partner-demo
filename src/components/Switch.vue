<script setup>
// Switch 开关(Figma: China Design system for mobile → Switch 开关,label=none)。
// medium 45×28:开 圆点 21×21(x20.5 y3.5),关 圆点 16×16(x6 y6)。
// small  39×24:开 圆点 18×18(x18 y3),关 圆点 14×14(x5 y5,带 0.5px #F2F4F7 描边)。
// 开:底 brand-color;关:底 component-border;圆点白色带阴影。禁用、加载、带文字等变体尚未实现。
const model = defineModel({ type: Boolean, default: false })
defineProps({ size: { type: String, default: 'medium' } }) // 'small' | 'medium'
</script>

<template>
  <button class="switch" :class="[size, { on: model }]" role="switch" :aria-checked="model" @click.stop="model = !model">
    <i class="dot" />
  </button>
</template>

<style scoped>
.switch { position: relative; flex: none; border-radius: 999px; background: var(--component-border); transition: background 0.2s ease; }
.switch.on { background: var(--brand-color); }
.dot { position: absolute; border-radius: 50%; background: var(--bg-color-container); box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1); transition: all 0.2s ease; }
.switch.on .dot { box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.12), 0 4px 5px rgba(0, 0, 0, 0.08), 0 1px 10px rgba(0, 0, 0, 0.05); }

.medium { width: 45px; height: 28px; }
.medium .dot { left: 6px; top: 6px; width: 16px; height: 16px; }
.medium.on .dot { left: 20.5px; top: 3.5px; width: 21px; height: 21px; }

.small { width: 39px; height: 24px; }
.small .dot { left: 5px; top: 5px; width: 14px; height: 14px; border: 0.5px solid var(--bg-color-component-disabled); box-sizing: border-box; }
.small.on .dot { left: 18px; top: 3px; width: 18px; height: 18px; border: 0; }
</style>
