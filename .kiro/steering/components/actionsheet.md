---
inclusion: manual
---

# ActionSheet 动作面板

用途:从屏幕底部弹出的操作面板,让用户在多个操作里选一个(Figma 页头说明未单独读取,按组件用途整理)。
来源:Figma 文件 China Design system for mobile(`EwHKttY9aJIOS7TM3RqGoW`),页面“ActionSheet 动作面板”,节点 `24386:5277`;面板组件集 `ActionSheet 动作面板`(`27454:30291`),子组件集 `item/action-cell`(`27454:29041`,列表项)、`item/action-des`(`27454:29431`,描述行)、`item/4 columns`(`27257:19692`,宫格项)。

页面里的分类:Type 组件类型(List ActionSheet 列表型、Gird ActionSheet 宫格型)、Style 组件样式(Normal List、List with Icon、Normal Gird、Multiple Rows Scrolling 多行滚动宫格、with Description 带描述、with Badge 带徽标、with Swiper 带翻页宫格、with Description And Scrolling 带描述多行滚动宫格)、Status 组件状态(List ActionSheet Status 选项状态、List ActionSheet Alignment 对齐方式)。

## 变体属性

面板(ActionSheet 动作面板,共 60 个变体左右):

| 属性 | 取值 | 说明 |
|---|---|---|
| theme | list / gird(Figma 原拼写) | 列表型 / 宫格型 |
| align | center / left | 列表项对齐方式(宫格型里表示描述行对齐) |
| cancel | true / false | 底部是否有“取消”行 |
| description | true / false | 顶部是否有描述行 |
| item | 2 / 4 / 6 / 8(only gird) / >8(only gird) | 选项个数;8 以上只有宫格型 |

列表项(item/action-cell):

| 属性 | 取值 | 说明 |
|---|---|---|
| theme | default / primary / error | 文字颜色 |
| icon | true / false | 文字前是否带 24×24 图标(`app`) |
| align | center / left | 对齐 |
| no-border | true / false | 是否去掉底边线(最后一项) |
| disabled | true / false | 禁用 |
| badge | true / false | 文字右上角是否带红点 |

描述行(item/action-des):`align` center / left,`no-border` true / false。宫格项(item/4 columns):`image` / `icon`、`layout=vertical`、`description`、`badge`。

## 规格

面板整体:宽 375(固定),高随内容;顶部圆角 12px,底部无圆角;列表型 cancel=true 时纵向排布、间距 8px,底色 `#F2F4F7`;其他情况底色 `#FFFFFF`。

| 部位 | 数值 |
|---|---|
| 列表项 | 横排,内边距 16px,间距 8px(图标与文字),底边线 0.5px `#DFE1E8`;center 居中、left 靠左;文字 H7 16/Regular(行高 24);图标 24×24 |
| 描述行(列表型) | 内边距 `12px 16px`,底边线 0.5px `#DFE1E8`,文字 Body 14/Regular `#8F9195` |
| 取消行 | 内边距 `12px 16px`,白底,文字 H7 16/Regular,居中,文案 `Cancel` |
| 徽标 | 红点 8×8,圆角 999,位置相对文字末端 x=-2、y=-16(即文字右上角) |
| 宫格 | 列容器纵向,下内边距 8px,底边线 0.5px `#DFE1E8`;描述行内边距 `12px 16px`;每行横排,每行 4 项 |
| 宫格项 | 宽 80,内边距 `16px 8px 12px`,纵向居中,间距 8px |
| 宫格图片 | 40×40,圆角 6px,描边 0.5px `rgba(20,20,20,0.06)` |
| 宫格图标 | 底框 40×40,内边距 8px,底 `#F2F4F7`,圆角 6px,图标 24×24 |
| 宫格标题 | Foot 12/Regular(行高 20),`#141414`,居中 |

遮罩颜色、弹出动效:规范里未读到(遮罩属于 Popup 组件);代码里按实际 App 的效果用 `rgba(0,0,0,0.5)`(遮罩属于 Popup 组件)。多行滚动、翻页(Swiper)宫格的细节:未读到,本文件没有整理。

## 颜色

| 部位 | Figma 值 | 令牌 |
|---|---|---|
| 面板、列表项、取消行背景 | `#FFFFFF` | `--bg-color-container` |
| cancel=true 的列表容器底(项与取消之间的间隔) | `#F2F4F7` | `--bg-color-component` |
| 分割线 | `#DFE1E8` | `--component-stroke` |
| 文字 default | `#141414` | `--text-color-primary` |
| 文字 primary | `#1450F5` | `--brand-color`(文字也可用 `--text-color-brand`) |
| 文字 error | `#F51414` | `--error-color` |
| 文字 disabled | `#ABADB2` | `--text-color-disabled` |
| 描述文字 | `#8F9195` | `--text-color-placeholder` |
| 徽标 | `#F51414` | `--error-color` |
| 宫格图标底 | `#F2F4F7` | `--bg-color-component` |
| 宫格图片描边 | `rgba(20,20,20,0.06)` | 语义令牌里没有 |

按下状态:未读到(没有对应变体)。

## 业务稿使用情况

业务稿(global partner delivery)里没有。实际 App 的个人信息页点“语言”会弹出列表型动作面板:中文、English、Français、Italiano、Deutsch、Español、Suomi 七项加“取消”,当前语言文字用 primary 蓝色。Demo 已按此实现(`src/views/Profile.vue`)。

## 代码现状

- 组件:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/ActionSheet.vue`。用 `v-model` 控制显示,`items`、`theme`(list / grid)、`align`、`description`、`cancel` 属性,事件 `select`、`cancel`。通过 Teleport 渲染到手机画布 `.phone` 里,盖在 TabBar 之上、状态栏和底部 Bar 之下;面板底部留出 `--home-indicator-h`。
- 使用处:个人信息页的语言选择(`src/views/Profile.vue`)。
- 演示页:`src/views/DemoActionSheet.vue`,地址 `/#/demo/action-sheet`(不在导航里);加 `?open=list`、`?open=icon`、`?open=grid` 可直接打开对应面板。
- 已实现:列表型(三种文字颜色、禁用、图标、徽标、描述、取消、center/left)、宫格型(图标或图片、徽标、描述,每行 4 项)。
- 未实现:多行滚动宫格、翻页宫格、item>8 的情况;遮罩色暂用 `rgba(0,0,0,0.4)`(规范里没有)。
- 语义:宫格图标用的是 `app` 占位图标(`src/assets/icons/app.svg`)。
