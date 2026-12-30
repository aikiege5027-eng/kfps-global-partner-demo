---
inclusion: manual
---

# Link 链接

用途(Figma 页头说明原文):“按照时间顺序或倒序规则的展示信息内容。”这句话与链接的用途不符,看起来是从别的组件复制来的,仅作摘录;按组件形态,Link 是可点击的文字链接。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Link 链接”,节点 `24385:5235`,组件集 `26513:5831`(共 270 个变体)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| size | large / medium / small | 见“规格” |
| theme | primary / default / danger / success / warning | primary 品牌蓝;default 黑色文字;danger 红;success 绿;warning 橙 |
| state | normal / active | active 为按下态 |
| prefixIcon | true / false | 文字前图标 |
| suffixIcon | true / false | 文字后图标 |
| underline | true / false | 是否带下划线 |
| disabled | true / false | 禁用态 |
| Text(组件属性) | 文本,默认 `Link` | 链接文字 |

## 规格

| size | 文字样式(无下划线) | 文字样式(有下划线) | 图标尺寸 |
|---|---|---|---|
| large | H7 16/Regular(16/24) | H5 16/underline(Regular 16/24,下划线;数据里字体为 Inter) | 18×18 |
| medium | Body 14/Regular(PingFang SC 400,14/22) | Body 14/underline(PingFang SC 400,14/22,下划线) | 16×16 |
| small | 未命名样式 `style_92f7b3a8`(PingFang SC 400,12/20) | Foot 12/underline(Regular 12/20,下划线;数据里字体为 Inter) | 14×14 |

通用:
- 横向 auto layout,垂直居中,宽高随内容(hug)。
- 只有文字时 gap 值为 `8px`(只有一个子元素,实际无影响);带前缀或后缀图标时,文字与图标间距 `4px`。
- 圆角 `3px`。无内边距、无边框、无填充。
- 高度未在数据里给出,由行高决定:large 24、medium 22、small 20。
- 不同 size 的下划线样式字体不一致(medium 为 PingFang SC,large 和 small 为 Inter),可能是设计稿笔误,未确认。

## 颜色

只有文字色(和图标色,与文字同色未单独核对)。

| theme | normal | active | disabled |
|---|---|---|---|
| primary | `#1450F5` = `--text-color-link`(同值 `--brand-color`) | `#1444C8` = `--brand-color-active` | `#A1B9FB` = `--brand-color-disabled` |
| default | `#141414` = `--text-color-primary` | `#1444C8` = `--brand-color-active` | `#ABADB2` = `--text-color-disabled` |
| danger | `#F51414` = `--error-color` | `#C41010` = `--error-color-active` | `#FBA1A1` = `--error-color-disabled` |
| success | `#1ED273` = `--success-color` | `#16B662` = `--success-color-active` | `#8CEEBA` = `--success-color-disabled` |
| warning | `#F98600` = `--warning-color` | `#D97019` = `--warning-color-active` | `#FFD18D` = `--warning-color-disabled` |

不确定的映射:
- 链接蓝在语义令牌里有专用的 `--text-color-link` 和通用的 `--brand-color`,两者同值;Link 组件建议用 `--text-color-link`。active 与 disabled 没有链接专用令牌,按同值借用 `--brand-color-active`、`--brand-color-disabled`。
- default 主题的 active 是蓝色 `#1444C8`(不是黑色),与其他主题一致,按数据照写。
- 没有 hover 变体。

## 业务稿使用情况

设备详情的 Refresh:Body 14/Regular,颜色 `#1450F5`,无下划线。对应组件库 `size=medium, theme=primary, state=normal, underline=false, disabled=false`。

## 差异

文字样式和颜色与组件库一致。业务稿里没有写明 active、disabled 状态,代码里也没有实现(见下)。

## 代码现状

- `src/` 里没有 Link 组件。
- Refresh 是原生 `<button class="link" @click="refresh">Refresh</button>`,位于 `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/views/DeviceDetail.vue`(模板第 56 行)。
- 样式在同文件第 126 行:`.link { color: var(--color-primary); font-size: 14px; }`。`--color-primary`(`#1450f5`)是 `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/styles/tokens.css` 里的旧命名,值与 `--text-color-link` 相同,但名称不是语义令牌。没有设置行高、按下态和禁用态。
