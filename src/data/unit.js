// UST 当前设备的信息(演示用,只存内存,刷新后清空)。Edit equipment info 页保存后写这里,Unit Info 页读这里。
import { reactive } from 'vue'

export const unit = reactive({
  ken: '',
  address: '',
  note: '',
  oem: '10280672', // OEM Serial No.:由控制器读出,不可编辑(示例值取自 UST 截图)
})
