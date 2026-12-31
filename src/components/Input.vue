<script setup>
// 输入框(行式,水平布局)。规范见 .kiro/steering/components/input.md(Figma: China Design system for mobile → Input 输入框,node 24386:5249)。
// 已实现:layout = horizontal(标签在左,默认)/ vertical(标签在上,标签文字较长时用)、label、required、tips、disable、suffix 槽、align(left/center/right)。
// 未实现:外置标签样式、输入中/错误状态、各类特定输入框(规范里有,用到时再加)。
defineProps({
  modelValue: String,
  label: String,
  placeholder: String,
  tips: String,
  required: Boolean,
  disabled: Boolean,
  layout: { type: String, default: 'horizontal' }, // horizontal | vertical
  align: { type: String, default: 'left' },
  maxlength: Number,
  inputmode: String,
})
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="input">
    <div class="row" :class="[layout, { 'has-tips': tips }]">
      <label v-if="label" class="label">{{ label }}<i v-if="required"> *</i></label>
      <div class="body">
        <input
          :value="modelValue" :placeholder="placeholder" :disabled="disabled" :maxlength="maxlength" :inputmode="inputmode"
          :style="{ textAlign: align }" @input="$emit('update:modelValue', $event.target.value)"
        />
        <p v-if="tips" class="tips" :style="{ textAlign: align }">{{ tips }}</p>
      </div>
      <slot name="suffix" />
    </div>
  </div>
</template>

<style scoped>
/* 通栏样式:白底,左内边距 16(分割线从内边距后开始),输入行内边距 16 16 16 0、间距 16、高 56,底部 0.5px 分割线 */
.input { padding-left: 16px; background: var(--bg-color-container); }
.row { display: flex; align-items: center; gap: 16px; min-height: 56px; padding: 16px 16px 16px 0; border-bottom: 0.5px solid var(--component-stroke); }
.row.has-tips { align-items: flex-start; }
/* 垂直布局:标签在上(Body 14/Regular),内容在下,间距 8;标签宽度铺满 */
.row.vertical { flex-direction: column; align-items: stretch; gap: 8px; position: relative; }
.row.vertical :slotted(.lock) { position: absolute; right: 16px; bottom: 16px; }
.row.vertical .label { width: auto; font-size: 14px; line-height: 22px; }
.label { flex: none; width: 81px; font-size: 16px; line-height: 24px; color: var(--text-color-primary); }
.label i { font-style: normal; color: var(--error-color); }
.body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
input { width: 100%; height: 24px; font-size: 16px; line-height: 24px; color: var(--text-color-primary); }
input::placeholder { color: var(--text-color-placeholder); }
input:disabled { color: var(--text-color-disabled); -webkit-text-fill-color: var(--text-color-disabled); }
.tips { font-size: 12px; line-height: 20px; color: var(--text-color-placeholder); }
</style>
