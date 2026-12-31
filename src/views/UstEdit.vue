<script setup>
// Edit equipment info:UST 编辑设备信息。点 Unit Info 页的 Edit 进入。
// 按设计规范的整页表单模板(Figma: China Design system for mobile → Template 页面模版 → 个人信息表单页,node 31439:41489)搭:
// NavBar 居中标题 → Input / Textarea 行式表单(垂直布局:标签在上、输入在下,行底 0.5px 分割线;字段标签较长,左右并排放不下)→ 底部主按钮 Save(Button base + primary + large,没有改动时禁用)。
// 字段取自 UST 原 App 的编辑弹窗:KEN(8 位数字,提示 “Enter the 8-digit KEN”)、Address(这里先做成文字输入,原 App 是地址搜索)、Location Note(最多 50 字)、OEM Serial No.(不可编辑)。
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import NavBar from '../components/NavBar.vue'
import Icon from '../components/Icon.vue'
import Input from '../components/Input.vue'
import Textarea from '../components/Textarea.vue'
import { unit } from '../data/unit'

const router = useRouter()
const ken = ref(unit.ken)
const address = ref(unit.address)
const note = ref(unit.note)

const kenOk = computed(() => ken.value === '' || /^\d{8}$/.test(ken.value))
const dirty = computed(() => ken.value !== unit.ken || address.value !== unit.address || note.value !== unit.note)
const canSave = computed(() => dirty.value && kenOk.value)

const save = () => {
  unit.ken = ken.value
  unit.address = address.value
  unit.note = note.value
  router.back()
}
</script>

<template>
  <NavBar title="Edit equipment info" />
  <div class="page-scroll">
    <Input v-model="ken" layout="vertical" label="KEN" placeholder="12345678" tips="Enter the 8-digit KEN" :maxlength="8" inputmode="numeric" />
    <Input v-model="address" layout="vertical" label="Address" placeholder="Search for an address…" />
    <Textarea v-model="note" layout="vertical" label="Location Note" placeholder="e.g., Main Lobby Elevator" :maxlength="50" />
    <!-- 不可编辑字段:已有值(读自控制器)但不能改。文字用 --text-color-secondary(比占位文字深,表示已有值;Input 禁用态规范是 --text-color-disabled,这里按用户要求改深),右侧加一个锁图标(规范 item/suffix 的 icon 类型) -->
    <Input class="readonly-val" :model-value="unit.oem" layout="vertical" label="OEM Serial No." tips="Read from the controller, cannot be edited" disabled>
      <template #suffix><span class="lock"><Icon name="lock-on" :size="20" /></span></template>
    </Input>
  </div>
  <footer class="footer">
    <button class="btn-primary" :disabled="!canSave" @click="save">Save</button>
  </footer>
</template>

<style scoped>
.page-scroll { padding-bottom: 0 !important; }
.lock { color: var(--text-color-placeholder); display: grid; place-items: center; }
.readonly-val :deep(input:disabled) { color: var(--text-color-secondary); -webkit-text-fill-color: var(--text-color-secondary); }
.footer { flex: none; padding: 16px 16px calc(var(--home-indicator-h) + 16px); background: var(--bg-color-container); }
.btn-primary { display: flex; align-items: center; justify-content: center; width: 100%; height: 48px; padding: 12px 20px; border-radius: 6px; background: var(--brand-color); color: var(--text-color-white); font-size: 16px; line-height: 24px; font-weight: 600; }
.btn-primary:disabled { background: var(--brand-color-disabled); cursor: not-allowed; }
.btn-primary:not(:disabled):active { background: var(--brand-color-active); transform: none; opacity: 1; }
</style>
