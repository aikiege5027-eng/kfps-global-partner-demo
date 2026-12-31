<script setup>
// 对话框。规范见 .kiro/steering/components/dialog.md(Figma: China Design system for mobile → Dialog 对话框,node 24386:5278)。
// 已实现:标题 + 描述(都可省略),底部按钮区 button-theme = text(文字按钮,带分割线)/ base(水平基础按钮)。
// 标题和描述居中(按 Figma 文字按钮样式示例图)。
// 带输入框(Dialog with Input):input=true 时,内容区内边距 32 24 24、间距 16,输入框灰底 bg-color-component、内边距 12 16、圆角 6、占位文字 text-color-placeholder;打开时自动聚焦;confirmDisabled 时确认按钮禁用。
// 未实现:图片、垂直按钮、关闭按钮(规范里有,用到时再加)。
// 遮罩:规范没有给出遮罩色,这里取 rgba(0,0,0,0.6)(按 KFPS 真机截图估计,待确认)。
import { ref, watch, nextTick } from 'vue'
const props = defineProps({
  modelValue: Boolean, // 是否显示
  input: Boolean, // 是否带输入框
  inputValue: { type: String, default: '' },
  inputPlaceholder: String,
  inputMaxlength: Number,
  inputmode: String,
  confirmDisabled: Boolean,
  title: String,
  content: String,
  cancelText: { type: String, default: 'Cancel' },
  confirmText: { type: String, default: 'Confirm' },
  showCancel: { type: Boolean, default: true },
  buttonTheme: { type: String, default: 'text' }, // text | base
})
const emit = defineEmits(['update:modelValue', 'update:inputValue', 'cancel', 'confirm'])
const inputEl = ref(null)
watch(() => props.modelValue, (v) => { if (v && props.input) nextTick(() => inputEl.value && inputEl.value.focus()) })
const close = (ev) => { emit('update:modelValue', false); emit(ev) }
</script>

<template>
  <Transition name="dlg">
    <div v-if="modelValue" class="mask" role="dialog" aria-modal="true">
      <div class="dialog" :class="[buttonTheme, { withInput: input }]">
        <div class="content">
          <h4 v-if="title">{{ title }}</h4>
          <p v-if="content">{{ content }}</p>
          <div v-if="input" class="field">
            <input ref="inputEl" :value="inputValue" :placeholder="inputPlaceholder" :maxlength="inputMaxlength" :inputmode="inputmode" @input="emit('update:inputValue', $event.target.value)" />
          </div>
        </div>
        <div class="footer">
          <button v-if="showCancel" class="btn cancel" @click="close('cancel')">{{ cancelText }}</button>
          <i v-if="showCancel && buttonTheme === 'text'" class="vline" />
          <button class="btn confirm" :disabled="confirmDisabled" @click="close('confirm')">{{ confirmText }}</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.mask { position: absolute; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.6); }
.dialog { width: 311px; border-radius: 12px; background: var(--bg-color-container); overflow: hidden; }
.content { display: flex; flex-direction: column; gap: 8px; padding: 32px 24px 0; text-align: center; }
h4 { font-size: 18px; line-height: 26px; font-weight: 600; color: var(--text-color-primary); }
p { font-size: 16px; line-height: 24px; font-weight: 400; color: var(--text-color-secondary); }
.dialog.withInput .content { gap: 16px; padding-bottom: 24px; text-align: center; }
.field { padding: 12px 16px; border-radius: 6px; background: var(--bg-color-component); text-align: left; }
.field input { width: 100%; font-size: 16px; line-height: 24px; color: var(--text-color-primary); }
.field input::placeholder { color: var(--text-color-placeholder); }
.btn:disabled { color: var(--brand-color-disabled) !important; cursor: not-allowed; }
.btn { transition: none; }
.btn:active { transform: none; opacity: 1; }

/* text:顶部 0.5px 分割线,按钮 large(内边距 16 20,H7 16/Semibold),两个按钮之间竖线 */
.dialog.text .content { padding-bottom: 24px; } /* 规范里内容区下内边距是 0;按 Figma 示例图量,文字到分割线约 27,这里留 24(待确认) */
.dialog.text .footer { display: flex; align-items: stretch; border-top: 0.5px solid var(--component-stroke); }
.dialog.text .btn { flex: 1; padding: 16px 20px; font-size: 16px; line-height: 24px; font-weight: 600; border-radius: 6px; }
.dialog.text .cancel { color: var(--text-color-primary); }
.dialog.text .confirm { color: var(--brand-color); }
.dialog.text .btn:active { background: var(--bg-color-container-active); }
.vline { width: 0.5px; background: var(--component-stroke); }

/* base:内边距 24,按钮间距 12,按钮 medium(内边距 8 16,圆角 6),取消 light、确认 primary,各占一半 */
.dialog.base .footer { display: flex; gap: 12px; padding: 24px; }
.dialog.base .btn { flex: 1; padding: 8px 16px; border-radius: 6px; font-size: 16px; line-height: 24px; font-weight: 600; }
.dialog.base .cancel { background: var(--brand-color-light); color: var(--brand-color); }
.dialog.base .confirm { background: var(--brand-color); color: var(--text-color-white); }
.dialog.base .cancel:active { background: var(--brand-color-light-active); }
.dialog.base .confirm:active { background: var(--brand-color-active); }

.dlg-enter-active, .dlg-leave-active { transition: opacity 0.2s ease; }
.dlg-enter-active .dialog, .dlg-leave-active .dialog { transition: transform 0.2s ease; }
.dlg-enter-from, .dlg-leave-to { opacity: 0; }
.dlg-enter-from .dialog, .dlg-leave-to .dialog { transform: scale(0.94); }
</style>
