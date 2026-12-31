---
inclusion: manual
---

# NoticeBar 公告栏

用途:用于在页面内显示重要的提示信息(提示、成功、警告、危险),可带图标、关闭或入口操作。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“NoticeBar 公告栏”,节点 `24386:5282`,组件集 `26988:13957`(共 40 个变体)。子组件集:`item/prefix-icon`(`26911:12644`,前置图标)、`item/suffix-icon`(`26911:20311`,后置图标:关闭或入口箭头)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| theme | default / success / warning / danger | default 是普通提示(信息);其余三种对应成功、警告、危险。页面上的状态名:Default、Success、Warning、Danger |
| prefixicon | true / false | 是否有前置图标 |
| suffixicon | true / false | 是否有后置图标:关闭按钮(`close-M`)或入口箭头(`chevron-right`) |
| operation | true / false | 是否带入口操作文字(文字末尾有品牌色加粗的操作文案,如 `Operate`),可与箭头图标一起出现 |
| text(组件属性) | 文本,默认 `This is a message text ` | 提示文字 |

页面里的分类名:Type 组件类型(Basic NoticeBar 纯文字、Scrolling NoticeBar 可滚动、NoticeBar with Icon 带图标、NoticeBar with Close Button 带关闭、NoticeBar with Operation 带入口、Customize Style NoticeBar 自定义样式)、Style 组件样式(Block Style 页面顶部通栏、Card Style 卡片顶部)。

前置图标 `item/prefix-icon` 随主题:info(`info-filled`)、success(`check-circle-filled`)、warning(`warning-circle-filled`)、error(危险,图标组件 `warning-circle-filled` 的另一种用法)、custom(自定义,示例为 `notification`),22×22。

## 规格

| 项 | 数值 |
|---|---|
| 宽度 | 375(通栏,随容器铺满) |
| 布局 | 横向,垂直方向随内容撑开(hug);左右内边距 16、上下内边距 13;子元素间距 8 |
| 内容区(`Content`) | 横向,宽度铺满,间距 8:前置图标在左,文字在右 |
| 前置图标 | 22×22 |
| 文字 | Body 14/Regular(14/22),`#141414`;多行时自动换行,宽度铺满 |
| 后置图标 | 22×22 的 `close-M` 或 `chevron-right`,放在行的最右边;和文字之间间距 12(容器内 gap 12) |
| 入口操作文字 | 在提示文字末尾,和正文同一段:字重 Semibold(600),颜色 `#1450F5` |
| 圆角 | 通栏样式没有圆角;卡片样式(Card Style)用在卡片顶部,圆角跟随卡片(只读到示例页的分类,未逐项核对数值) |

## 颜色

令牌映射(浅色):`#F3F6FE` = `--brand-color-light`;`#DBFBEA` = `--success-color-light`;`#FFF1DB` = `--warning-color-light`;`#FEF3F3` = `--error-color-light`;`#141414` = `--text-color-primary`;`#1450F5` = `--brand-color`。

| theme | 背景 | 令牌 | 文字 |
|---|---|---|---|
| default | `#F3F6FE` | `--brand-color-light` | `#141414`(`--text-color-primary`) |
| success | `#DBFBEA` | `--success-color-light` | `#141414` |
| warning | `#FFF1DB` | `--warning-color-light` | `#141414` |
| danger | `#FEF3F3` | `--error-color-light` | `#141414` |

- 文字颜色四种主题都是 `#141414`,没有随主题变色。
- 前置图标的颜色:图标是 SVG,填充没有读到。按主题色推断(default 品牌蓝、success 绿、warning 橙、danger 红),**不确定**。

## 未读到或不确定

- 可滚动公告栏(Scrolling)的滚动速度、循环方式:图稿没有给出。
- 前置、后置图标的颜色:未读到,上面是推断。
- 点击入口文字或箭头的反馈(按下态):没有 hover、按下状态变体。
- 关闭后的消失动画:没有给出。
- “Customize Style 自定义样式”示例的具体数值:未整理。

## 业务稿使用情况

业务稿(global partner delivery)里没有 NoticeBar。UST 的 Unit Info 页(`src/views/UstUnit.vue`)里,Control System 卡片下方的提示 “To get the SMLCD login password, download Parameters and open the System group.” 是这个组件的 default 主题加前置图标。

## 差异(UST 页面的提示和组件库)

| 项 | UST 页面当前写法 | 组件库 NoticeBar default |
|---|---|---|
| 背景 | `--brand-color-light` | 一致 |
| 内边距 | 上下左右 12 | 上下 13、左右 16 |
| 图标 | 16×16 `info-filled` | 22×22 |
| 文字颜色 | `--text-color-secondary` | `--text-color-primary`(`#141414`) |
| 位置、圆角 | 放在卡片内最下面,圆角 6 | 通栏样式放在页面顶部;卡片样式放在卡片最上面 |

## 代码现状

- `src/components/` 下没有 NoticeBar 组件;UST 的提示内联在 `src/views/UstUnit.vue`(`.tip`)。
