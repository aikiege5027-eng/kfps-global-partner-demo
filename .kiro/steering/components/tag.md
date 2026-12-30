---
inclusion: manual
---

# Tag 标签

用途(Figma 说明):用于表明主体的类目,属性或状态。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Tag 标签”,节点 `24386:5275`,组件集 `26737:7637`(共 1920 个变体)。同一页面还有 CheckTag 可选标签(组件集 `26766:16970`),本文件只在末尾附带说明,不展开。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| variant | dark / light / outline / lightOutline | 页面分类名:Dark、Light、Outline、Light-outline。dark 实心底;light 浅色底;outline 只有描边;lightOutline 浅色底加描边 |
| theme | default / primary / warning / danger / success | 页面上的主题名:Default、Primary、Warning、Danger、Success |
| size | extraLarge / large / medium / small | 页面上的尺寸名:ExtraLarge、Large、Medium、Small |
| shape | square / round / mark | 页面上的形状名:Square、Round、Mark。mark 为右侧圆角、左侧直角 |
| prefixIcon | true / false | 是否带前置图标(图标组件名 `tag`) |
| closable | true / false | 是否带关闭按钮(图标组件名 `close-M`) |
| disabled | true / false | 禁用 |
| text(组件属性) | 文本,默认 `Tag` | 标签文字 |

属性组合是完整笛卡尔积:4 × 5 × 4 × 3 × 2 × 2 × 2 = 1920。

## 规格

内部为横向 auto layout,宽高 hug,水平和垂直居中。

| size | 内边距 | 文字样式 | 行高 | 图标尺寸 | 间距(仅文字) | 间距(带前置图标) | 间距(带关闭) |
|---|---|---|---|---|---|---|---|
| extraLarge | `9px 16px` | Body 14/Regular | 22 | 16 | 未读到(只有一个子元素) | 4px | 12px |
| large | `3px 10px` | Body 14/Regular | 22 | 16 | 10px | 4px | 10px |
| medium | `2px 8px` | Foot 12/Regular | 20 | 14 | 8px | 4px | 8px |
| small | `2px 6px` | 10/Regular | 16 | 12 | 6px | 2px | 6px |

- 同时带前置图标和关闭按钮时:外层间距同“带关闭”列,图标与文字之间另有一层容器,间距同“带前置图标”列(medium 为 4px,small 为 2px)。
- 高度没有在数据里直接给出,按“行高 + 上下内边距”推算:extraLarge 40、large 28、medium 24、small 20。描边 1px 是否算在内未读到。
- 圆角:

| shape | 圆角 |
|---|---|
| square | extraLarge `6px`;large、medium、small `4px`(个别变体为 `3px`,见“差异”) |
| round | `128px` |
| mark | `0px 100px 100px 0px` |

- 边框:outline 和 lightOutline 为 1px 实线,颜色见下表;dark 和 light 无边框。
- 文字字重均为 Regular。

## 颜色

以下为 size=medium、shape=square、无图标无关闭按钮的取值;其他 size、shape 和图标变体的颜色在抽查中与此一致。文字色同时适用于图标和关闭按钮的颜色(未读到图标 SVG 的填充,按文字色推断,不确定)。

令牌对应(见 `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/.kiro/steering/design-system.md`):

| HEX | 语义令牌 | 备注 |
|---|---|---|
| `#1450F5` | `--brand-color` | |
| `#A1B9FB` | `--brand-color-disabled` | |
| `#F3F6FE` | `--brand-color-light`(禁用态用 `--brand-color-light-disabled`,值相同) | |
| `#1ED273` | `--success-color` | |
| `#8CEEBA` | `--success-color-disabled` | |
| `#DBFBEA` | `--success-color-light` | |
| `#F98600` | `--warning-color` | |
| `#FFD18D` | `--warning-color-disabled` | |
| `#FFF1DB` | `--warning-color-light` | |
| `#F51414` | `--error-color` | danger 主题 |
| `#FBA1A1` | `--error-color-disabled` | |
| `#FEF3F3` | `--error-color-light` | |
| `#141414` | `--text-color-primary` | |
| `#ABADB2` | `--text-color-disabled` | |
| `#FFFFFF` | `--text-color-white` | |
| `#C8CAD0` | `--component-border` | default 主题的描边 |
| `#F2F4F7` | `--bg-color-component` | 也等于 `--bg-color-component-disabled` |
| `#DFE1E8` | `--bg-color-container-active` / `--component-stroke` / `--bg-color-component-hover` 都是这个值 | **不确定**用哪个:dark + default 的底色,令牌里没有“标签默认底色”这一项 |

### 各主题取值(背景 / 边框 / 文字)

| 主题 | variant | 正常 | 禁用 |
|---|---|---|---|
| primary | dark | 底 `#1450F5`;字 `#FFFFFF` | 底 `#A1B9FB`;字 `#FFFFFF` |
| primary | light | 底 `#F3F6FE`;字 `#1450F5` | 底 `#F3F6FE`;字 `#A1B9FB` |
| primary | outline | 无底;边 `#1450F5`;字 `#1450F5` | 无底;边 `#A1B9FB`;字 `#A1B9FB` |
| primary | lightOutline | 底 `#F3F6FE`;边 `#1450F5`;字 `#1450F5` | 底 `#F3F6FE`;边 `#A1B9FB`;字 `#A1B9FB` |
| default | dark | 底 `#DFE1E8`;字 `#141414` | 底 `#F2F4F7`;字 `#ABADB2` |
| default | light | 底 `#F2F4F7`;字 `#141414` | 底 `#F2F4F7`;字 `#ABADB2` |
| default | outline | 无底;边 `#C8CAD0`;字 `#141414` | 无底;边 `#C8CAD0`;字 `#ABADB2` |
| default | lightOutline | 底 `#F2F4F7`;边 `#C8CAD0`;字 `#141414` | 底 `#F2F4F7`;边 `#C8CAD0`;字 `#ABADB2` |
| warning | dark | 底 `#F98600`;字 `#FFFFFF` | 底 `#FFD18D`;字 `#FFFFFF` |
| warning | light | 底 `#FFF1DB`;字 `#F98600` | 底 `#FFF1DB`;字 `#FFD18D` |
| warning | outline | 无底;边 `#F98600`;字 `#F98600` | 无底;边 `#FFD18D`;字 `#FFD18D` |
| warning | lightOutline | 底 `#FFF1DB`;边 `#F98600`;字 `#F98600` | 底 `#FFF1DB`;边 `#FFD18D`;字 `#FFD18D` |
| danger | dark | 底 `#F51414`;字 `#FFFFFF` | 底 `#FBA1A1`;字 `#FFFFFF` |
| danger | light | 底 `#FEF3F3`;字 `#F51414` | 底 `#FEF3F3`;字 `#FBA1A1` |
| danger | outline | 无底;边 `#F51414`;字 `#F51414` | 无底;边 `#FBA1A1`;字 `#FBA1A1` |
| danger | lightOutline | 底 `#FEF3F3`;边 `#F51414`;字 `#F51414` | 底 `#FEF3F3`;边 `#FBA1A1`;字 `#FBA1A1` |
| success | dark | 底 `#1ED273`;字 `#FFFFFF` | 底 `#8CEEBA`;字 `#FFFFFF` |
| success | light | 底 `#DBFBEA`;字 `#1ED273` | 底 `#DBFBEA`;字 `#8CEEBA` |
| success | outline | 无底;边 `#1ED273`;字 `#1ED273` | 无底;边 `#8CEEBA`;字 `#8CEEBA` |
| success | lightOutline | 底 `#DBFBEA`;边 `#1ED273`;字 `#1ED273` | 底 `#DBFBEA`;边 `#8CEEBA`;字 `#8CEEBA` |

- 数据里没有 hover、按下、选中状态;Tag 只有正常和禁用两种。
- 数据里 `#DBFBEA` 上的 `#1ED273` 文字、`#FFF1DB` 上的 `#F98600` 文字对比度偏低,这是设计稿原值,这里只记录。

## 业务稿使用情况

业务稿(global partner delivery)已知写法,统一为 variant=outline、size=medium、shape=square:

| 位置 | 文案 | 业务稿写法 | 对应组件库变体 |
|---|---|---|---|
| 设备列表、设备详情 | 24/7 | primary,底 `#F3F6FE`,边和字 `#1450F5`,圆角 3px | variant=lightOutline, theme=primary |
| 设备状态 | Online | success | variant=outline, theme=success |
| 设备状态 | Offline | warning(橙色) | variant=outline, theme=warning |
| 设备状态 | Unprovisioned | default,边框 `#C8CAD0` | variant=outline, theme=default |
| 事件列表 | Restored | success,size=small,内边距 `2px 6px`,文字 10/Regular | variant=outline, theme=success, size=small |

- 通用:内边距 `2px 8px`,圆角 4px,文字 Foot 12/Regular,边框 1px。

## 差异

- **24/7 的圆角**:业务稿为 3px(代码 `--radius-xs`),组件库里 lightOutline + primary + medium + square 的圆角是 4px。组件库中只有禁用态的 outline/primary 和 dark/default 两组变体写的是 3px(medium、large、small 都有),看起来是设计稿内部的不一致,待设计师确认 24/7 该用 3px 还是 4px。
- 其余已核对:Online/Offline/Unprovisioned 的颜色、内边距、字号、行高、边框宽度,以及 Restored 的 small 规格,与组件库一致。
- 业务稿里没有用到的组件库能力:dark、light 变体,danger 主题,extraLarge、large 尺寸,round、mark 形状,前置图标,关闭按钮,禁用态。

## 代码现状

- 实现:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/Tag.vue`。只有 `theme`(primary、success、warning、default)和 `small`(布尔)两个 props,没有 variant、shape、size 枚举、图标、关闭按钮和禁用态。
- 样式:通用 `padding: 2px 8px`、`border: 1px solid`、`font-size: 12px`、`line-height: 20px`、`border-radius: var(--radius-sm)`;`small` 为 `padding: 2px 6px`、`font-size: 10px`、`line-height: 16px`。
  - primary:`var(--brand-color)` 字和边,底 `var(--brand-color-light)`,圆角 `var(--radius-xs)`。
  - success / warning:`var(--success-color)` / `var(--warning-color)` 字和边,无底色。
  - default:字 `var(--text-color-primary)`,边 `var(--component-border)`。
- `--radius-xs` 为 3px、`--radius-sm` 为 4px,定义在 `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/styles/tokens.css`。
- 使用处:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/views/DeviceList.vue`(第 56、57 行,状态映射 `statusTheme` 在第 23 行)、`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/views/DeviceDetail.vue`(第 41、42、93 行,Restored 使用 `small`)。

## 附:CheckTag 可选标签(同页组件集 `26766:16970`)

属性:variant(dark / light / outline / lightOutline)、size、shape、prefixIcon、checked(true / false)、disabled。页面状态分类为 Normal、Checked、Disabled。业务稿和代码里未用到,颜色和规格未整理(未读到)。
