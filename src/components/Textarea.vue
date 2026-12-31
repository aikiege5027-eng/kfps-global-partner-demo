<script setup>
// 多行文本框(水平布局,带字数统计)。规范见 .kiro/steering/components/textarea.md(Figma: China Design system for mobile → Textarea 多行文本框,node 24386:5257)。
// 已实现:layout = horizontal / vertical、label、Indicator(字数统计 n/最大值)、disabled。未实现:外置标签、卡片样式。
defineProps({ layout: { type: String, default: 'horizontal' }, modelValue: { type: String, default: '' }, label: String, placeholder: String, maxlength: Number, disabled: Boolean, rows: { type: Number, default: 3 } })
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="textarea">
    <div class="row" :class="layout">
      <label v-if="label" class="label">{{ label }}</label>
      <div class="body">
        <textarea :value="modelValue" :placeholder="placeholder" :disabled="disabled" :maxlength="maxlength" :rows="rows" @input="$emit('update:modelValue', $event.target.value)" />
        <p v-if="maxlength" class="count">{{ modelValue.length }}/{{ maxlength }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.textarea { padding-left: 16px; background: var(--bg-color-container); }
.row { display: flex; gap: 16px; padding: 16px 16px 16px 0; border-bottom: 0.5px solid var(--component-stroke); }
.row.vertical { flex-direction: column; gap: 8px; }
.row.vertical .label { width: auto; font-size: 14px; line-height: 22px; }
.label { flex: none; width: 81px; font-size: 16px; line-height: 24px; color: var(--text-color-primary); }
.body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
textarea { width: 100%; resize: none; font-size: 16px; line-height: 24px; color: var(--text-color-primary); -webkit-user-select: text; user-select: text; }
textarea::placeholder { color: var(--text-color-placeholder); }
textarea:disabled { color: var(--text-color-disabled); -webkit-text-fill-color: var(--text-color-disabled); }
.count { align-self: flex-end; font-size: 12px; line-height: 20px; color: var(--text-color-placeholder); }
</style>
