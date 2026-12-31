---
inclusion: manual
---

# Collapse 折叠面板

用途(Figma 说明):可以折叠/展开的内容区域。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Collapse 折叠面板”,节点 `24386:5265`。组件集:`Collapse 折叠面板`(`27716:30544`,16 个变体)、`CollapseGroup 折叠面板组`(`27740:32816`,8 个变体)。

## 类型与样式

页面分类:

| 分类 | 名称 | 说明 |
|---|---|---|
| Type 组件类型 | Basic 基础折叠面板 | 单个面板,展开后显示内容 |
| | with Operation Instructions 带操作说明 | 头部右侧多一段操作说明文字(示例 `Expand`) |
| | Accordion 手风琴式 | 多个面板组成一组;同时只展开一个是我按 TDesign 的手风琴含义推断的,图稿没有写交互 |
| Style 组件样式 | Block Style 通栏样式 | CollapseGroup `theme=default`,宽 375,铺满 |
| | Card Style 卡片样式 | CollapseGroup `theme=card`,圆角 8px;页面示例宽 343,放在左右内边距 16 的容器里 |

## 变体属性

**Collapse 折叠面板**(`27716:30544`)

| 属性 | 取值 | 说明 |
|---|---|---|
| expand | true / false | 是否展开 |
| header right content | true / false | 头部右侧是否有操作说明文字 |
| disabled | true / false | 禁用 |
| expandicon | true / false | 是否显示右侧 chevron-down 箭头 |
| titleText(文本) | 默认 `Title` | 标题 |
| actionText(文本) | 默认 `Expand` | 操作说明 |
| contentText(文本) | 长段示例文字 | 内容(图稿里是纯文字,实际可放自定义内容,图层名就叫“自定义内容”) |

2 × 2 × 2 × 2 = 16 个变体。

**CollapseGroup 折叠面板组**(`27740:32816`)

| 属性 | 取值 |
|---|---|
| theme | default / card |
| count | 2 / 3 / 4 / 5(组内面板数) |

## 规格

| 部位 | 规格 |
|---|---|
| 面板 | 纵向,宽 375(组件内固定,实例里铺满),白底,左内边距 16 |
| 头部 Group | 横向,内边距 `16px 0`,垂直居中,间距 4;底边线 0.5px(`0 0 0.5px`) |
| 标题 | H7 16/Regular,水平铺满 |
| 操作说明 | H7 16/Regular,宽度随内容 |
| Operation 区 | 横向,右内边距 16,靠右,间距 4;内含 chevron-down 24×24(图标组件 `20141:2316`) |
| 无箭头(expandicon=false)且带操作说明 | 头部内边距改为 `16px 16px 16px 0` |
| 内容区外层 | 纵向,白底,左内边距 16,底边线 0.5px |
| 内容区内层 | 纵向,内边距 `16px 16px 16px 0`,间距 15 |
| 内容文字 | Body 14/Regular,铺满 |
| 卡片样式 | CollapseGroup 圆角 8px |

- 展开态的箭头在图稿里仍是同一个 chevron-down 组件,没有读到旋转角度(未读到)。代码里展开时直接调转为朝上,不做旋转动画。
- 组内面板之间没有间距,靠每个面板头部的底边线分隔。
- 头部高度:16 + 24 + 16 = 56。

## 颜色

| 部位 | HEX | 语义令牌 |
|---|---|---|
| 面板与内容区背景 | `#FFFFFF` | `--bg-color-container` |
| 标题、内容文字 | `#141414` | `--text-color-primary` |
| 操作说明 | `#8F9195` | `--text-color-placeholder` |
| 分隔线(头部和内容区底边) | `#DFE1E8` | `--component-stroke` |
| 禁用:标题、操作说明、内容文字 | `#ABADB2` | `--text-color-disabled` |
| 箭头图标 | SVG 填充未读到 | 未读到(代码里用 `--text-color-primary`,禁用时 `--text-color-disabled`) |

- 没有 hover、按下状态。

## 业务稿使用情况

业务稿里没有用到。Demo 的 UST Parameters 页用它展示参数分类:每个分类一张卡片(Collapse 单个面板 + 卡片圆角 8),卡片间距 8;各卡片共用展开状态,同时只展开一个;带箭头、不带操作说明;展开后的参数行是自定义内容。

## 差异

- Parameters 页相对组件库的调整(用户要求):卡片加 1px `--component-stroke` 描边、圆角 `--radius-lg`(和本页其他卡片一致);分类名改为 Semibold;标题行上下内边距改为 12(行高 48);箭头改为 20、颜色 `--text-color-secondary`。
- 参数行(名称在左、值在右)和子组标题(如 `HCDoorOpExit 1`)不在组件里,是放进“自定义内容”的写法:Body 14,名称 `--text-color-secondary` Regular,值 `--text-color-primary` Regular;行间距沿用内容区的 15;子组名 Body 14/Semibold `--text-color-secondary`,组内条目缩进 16。
- 卡片样式里最后一个面板的底边线:图稿示例被圆角裁切,是否保留未核对,代码里去掉了。

## 代码现状

- 实现:`src/components/Collapse.vue`。属性:`items`(`{ key, title, action?, disabled? }`)、`v-model`(展开的 key 数组)、`theme`(`default` / `card`)、`accordion`、`expandIcon`、`iconSize`(默认 24);内容用默认插槽(作用域参数 `item`)。
- 使用处:`src/views/UstUnit.vue` 的 Parameters 标签页(参数分类)。
