---
inclusion: manual
---

# Calendar 日历

用途(Figma 说明):按日历形式选择日期或日期区间。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Calendar 日历”,节点 `24386:5262`。日历面板为 `Calendar 日历`(组件 `27213:17689` 等,共多个变体),每个日期格为组件集 `item/date`(`27205:14790`)。

## 类型

页面按“Type 组件类型”分 5 种,面板结构相同,只是日期格内容和选择方式不同:

| 类型 | 说明 |
|---|---|
| Basic Calendar 基础日历 | 单选日期 |
| Calendar with Description 带单行描述 | 日期格下方有一行描述(`suffix`) |
| Calendar with Double Description 带双行描述 | 日期格上下各一行描述(`prefix` + `suffix`) |
| Calendar with Period Select 可选择区间日期 | 选起止两个日期,中间高亮 |
| Calendar with Time Select 可选择时间 | 日期之外再选时间,见下方“可选择时间(区间)” |

页面另有 Status 组件状态:Unselectable Date 不可选的日期(日期格 `disabled`)。

## 面板结构

整体:宽 375,高 668(页面示例,固定),白底 `--bg-color-container`,顶部圆角 `12px 12px 0 0`。由上到下是 title、content(星期行、月份块)、footer(一个 Button)。

| 区域 | 规格 |
|---|---|
| title | 横向,内边距 16;标题 H6 18/Semibold(行高 26),颜色 `--text-color-primary`;右侧 `close-M` 图标 24×24,位置 x=335、y=17 |
| content | 纵向,宽 375,间距 16 |
| days 星期行 | 横向,内边距 `0 16`,7 项间距 4;每项内边距 `12px 0`、居中;文字 Body 14/Regular(行高 22),颜色 `--text-color-secondary`(`#676A72`);文案 SUN、MON、TUE、WED、THU、FRI、SAT(周日在前) |
| month 月份块 | 纵向,内边距 `0 16`,间距 8;月份标题(如 `March 2023`)Body 14/Semibold,颜色 `--text-color-primary` |
| table / row | table 纵向间距 8;row 横向 7 格,间距 4;页面示例每月 5 行 |
| footer | 内有一个 Button 按钮。可选择时间变体里读到:按钮行内边距 16、间距 8,Button base / primary / large / round,宽度 fill(见下方“可选择时间(区间)”);其他变体的按钮未逐一核对 |

## 可选择时间(区间)

来源:组件 `type=range, format=default, timePicker=true`(节点 `27227:24164`,组件集 `Calendar 日历` `27213:17690`)。面板仍是宽 375、顶部圆角 12,title 和 content 与区间日历相同;footer 改为“时间选择 + 按钮”,盖在 content 下方(footer 位于 y=410,按总高 668 推算)。

| 区域 | 规格 |
|---|---|
| footer 外层 | 纵向,宽 375,白底 `--bg-color-container`,阴影 `0px -2px 12px 0px rgba(0,0,0,0.04)` |
| range-timePicker | 横向,两个 timePicker 平分宽度(各 fill),左 Start、右 End |
| timePicker | 纵向,内边距 `0 0 16px` |
| header | 内边距 `16px 0`,居中;文字 `Start` / `End`,H6 18/Semibold,`--text-color-primary` |
| content | 横向,内边距 `0 16px`,两列(时、分)各 fill |
| 列 columns | 纵向,项间距 16;页面示例每列显示 3 项(上、选中、下),内容高 104 |
| 选项 item/datetime-option(组件集 `27227:18734`) | 横向,内边距 `0 8px`,居中,每项高 24。未选中 H7 16/Regular `--text-color-secondary`(`#676A72`);选中 H7 16/Semibold `--text-color-primary`(`#141414`) |
| picker-indicator 选中条 | 156×40,圆角 6px,底色 `#F2F4F7`(`--bg-color-component`),在 content 左右内边距 16 内,垂直居中于选中项 |
| mask-top / mask-bottom | 各 156×32,分别在列顶部和底部,白色到透明的线性渐变(`linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0) 100%)`,底部的方向数据里也是 180deg,按常理应反向,未确认) |
| footer 按钮行 | 横向,内边距 16,间距 8,居中 |
| 按钮 | Button `variant=base, theme=primary, size=large, shape=round`(内边距 `12px 20px`,圆角 128px,高 48),宽度 fill,文字 `Confirm` H7 16/Semibold 白色 |

- 时、分的取值范围、步长,以及时间与日期的联动规则(例如同一天结束时间早于开始时间时怎么办),图稿里没有说明(未读到)。
- 按钮行间距为 8,说明可以放多个按钮;但图稿示例只有一个 Confirm。

## 日期格 item/date

7 列,每格 44×60(组件内标注的设计宽高;列宽实际随行铺满),纵向 auto layout,内边距 `4px 0`,间距 `-2px`,圆角 6px。日期数字 H7 16/Semibold(行高 24,居中)。

布尔属性:`prefix`(上方描述)、`suffix`(下方描述)、`select`、`select-start`、`select-end`、`hight-light`(原名拼写如此,高亮)、`now`(今天)、`empty`(空格,补月初空位)、`disabled`。描述文字 10/Regular(行高 16,居中,每行高 16)。只有 `suffix` 时内容靠底(`justifyContent: flex-end`);有 `prefix` 时内容居中或靠顶。

## 颜色

| 状态 | 格背景 | 日期文字 | 描述文字 | 语义令牌 |
|---|---|---|---|---|
| 默认 | `#FFFFFF` | `#141414` | 未逐一读到 | `--bg-color-container` / `--text-color-primary` |
| 今天(now) | `#FFFFFF` | `#1450F5` | 未读到 | `--brand-color` |
| 高亮(hight-light) | `#F3F6FE`(格背景外扩 4px,宽 52×60,与相邻格连成条) | `#141414` | 未读到 | `--brand-color-light` |
| 选中(select) | `#1450F5` | `#FFFFFF` | `#FFFFFF`(上下描述都是白) | `--brand-color` / `--text-color-white` |
| 区间起点(select-start) | `#1450F5`,圆角 `6px 0 0 6px`,右侧外接 4px 宽 `#F3F6FE` 条 | `#FFFFFF` | 未读到 | `--brand-color-light` 为连接条 |
| 区间终点(select-end) | `#1450F5`,圆角 `0 6px 6px 0`,左侧外接 4px 宽 `#F3F6FE` 条 | `#FFFFFF` | 未读到 | 同上 |
| 禁用(disabled) | `#FFFFFF` | `#ABADB2` | 未读到 | `--text-color-disabled` |
| 带描述的默认格 | `#FFFFFF` | 页面示例中 prefix 与日期红色 `#F51414`(`--error-color`),suffix `#ABADB2`(`--text-color-disabled`) | 同左 | 红色是示例中的节日标注样式,不是通用规则 |

- 区间中间格(区间内、既非起点也非终点)的专用变体名是 `hight-light=true`,即 `#F3F6FE` 底、`#141414` 字,与高亮同一个变体。我是按页面示例推断的,不确定。
- 同时 `hight-light` + `now`、`disabled` + `now` 都有变体,颜色组合本文件未逐个读取(未读到)。
- 没有 hover、按下状态。

## 业务稿使用情况

业务稿里没有用到日历。Demo 的 UST Fault Log 日期筛选使用“可选择时间(区间)”类型。

## 代码现状

- 实现:`src/components/Calendar.vue`,支持区间日期;传 `time` 时显示 Start / End 时间选择(时 00–23、分 00–59,步长 1,这是我定的,图稿未写)。
- Fault Log 另加了 Reset 按钮(`reset-text`),放在 Confirm 左侧,图稿示例里没有,待设计师确认。
- 星期文案(SUN…SAT)在设计稿里是英文;多语言要不要翻译,设计稿没写。
