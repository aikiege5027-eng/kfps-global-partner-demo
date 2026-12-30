---
inclusion: manual
---

# Switch 开关

用途:二选一的开关,用于 Cell 右侧(item/note 的 switch 变体)等。
来源:Figma 文件 China Design system for mobile(`EwHKttY9aJIOS7TM3RqGoW`),组件集 `Switch 开关`(`26642:6479`)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| sized | small / medium / large | small 39×24,medium 45×28,large 52×32 |
| label | none / text / icon | 无标签 / 圆点旁文字(开、关)/ 圆点内图标(check、close-M) |
| value | true / false | 开 / 关 |
| disabled | true / false | 禁用 |
| loading | true / false | 加载中(圆点内显示 circle 图标) |

## 规格(medium,label=none)

| 项 | 数值 |
|---|---|
| 尺寸 | 45×28,圆角 999 |
| 开 | 底 `#1450F5`;圆点 21×21,位置 x20.5 y3.5,白色,阴影 `0 2px 4px -1px rgba(0,0,0,.12), 0 4px 5px rgba(0,0,0,.08), 0 1px 10px rgba(0,0,0,.05)` |
| 关 | 底 `#C8CAD0`;圆点 16×16,位置 x6 y6,白色,阴影 `0 2px 5px rgba(0,0,0,0.1)`(Light/Shadow/1) |
| 禁用 | 开:底 `#A1B9FB`;关:底 `#F2F4F7` |
| 加载 | 开:底 `#A1B9FB`;关:底 `#F2F4F7`,圆点内 17×17 circle 图标,透明度 0.9 |
| 文字标签(label=text) | medium 用 Body 14/Regular,开为 `#1450F5`、关为 `#ABADB2`;large 用 H7 16/Regular;small 用 Foot 12/Regular |

## 规格(small,label=none)

| 项 | 数值 |
|---|---|
| 尺寸 | 39×24,圆角 999 |
| 开 | 底 `#1450F5`;圆点 18×18,位置 x18 y3,白色,同 medium 的开态阴影 |
| 关 | 底 `#C8CAD0`;圆点 14×14,位置 x5 y5,白色,0.5px `#F2F4F7` 描边,阴影 `0 2px 5px rgba(0,0,0,0.1)` |

## 颜色

| 部位 | Figma 值 | 令牌 |
|---|---|---|
| 开启底 | `#1450F5` | `--brand-color` |
| 关闭底 | `#C8CAD0` | `--component-border`(grey/400) |
| 禁用开启底 | `#A1B9FB` | `--brand-color-disabled` |
| 禁用关闭底 | `#F2F4F7` | `--bg-color-component-disabled` |
| 圆点 | `#FFFFFF` | `--bg-color-container` |
| 关闭时文字 | `#ABADB2` | `--text-color-disabled` |

阴影没有对应的语义令牌(设计规范里 Shadows 尚未提取)。

## 业务稿使用情况

业务稿(global partner delivery)没有用到。实际 App 的个人信息页有“深色模式”开关,Demo 里用 small 开关。

## 代码现状

- `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/Switch.vue`:实现了 sized=small 和 medium(`size` 属性,默认 medium)、label=none、value 开/关。`v-model` 绑定布尔值。
- 个人信息页的“深色模式”用 small。
- 未实现:large、label=text/icon、disabled、loading。需要时先在 `Switch.vue` 里加属性。
- 个人信息页的“深色模式”开关目前只是演示,没有真正切换主题(深色令牌尚未实现)。
