---
inclusion: manual
---

# DateTimePicker 时间选择器

用途(Figma 说明):用于选择一个时间点或者一个时间段。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“DatetimePicker 时间选择器”,节点 `24386:5248`。面板组件 `DateTimePicker 时间选择器`(`27227:19112`),每一列的选项为组件集 `item/datetime-option`(`27227:18734`)。

## 类型与样式

Type 组件类型(按列组合,都是滚轮式多列选择):

| 类型 | 列 |
|---|---|
| Year Month Date 年月日选择器 | 年、月、日 |
| Date Week Picker 年月日带星期选择器 | 年月日 + 星期(具体列的拆法本文件未读到) |
| Month Picker 年月选择器 | 年、月 |
| Date Picker 月日选择器 | 月、日 |
| Second Picker 时分秒选择器 | 时、分、秒 |
| Date with Second 年月日时分秒选择器 | 年月日 + 时分秒 |

Style 组件样式:DatetimePicker with Title 带标题;DatetimePicker without Title 无标题(无标题时 header 里不显示标题文字,取消、确认仍在)。

属性:`titleText`(默认 `DateTime`);选项 `item/datetime-option` 有 `selected`(true / false)和 `empty`(true / false,补位空项),文本属性 `datetimeText`。

## 规格

整体:宽 375,高度随内容(hug),白底 `--bg-color-container`,顶部圆角 `12px 12px 0 0`,底部内边距 16。纵向 auto layout。

| 区域 | 规格 |
|---|---|
| header | 横向,内边距 `16px 0`,内容居中;标题在中间,H6 18/Semibold,颜色 `--text-color-primary`;左侧 `Cancel`、右侧 `Confirm` 都是 Link 链接组件(取消在 x=16,确认在 x=307,y=18 绝对定位;链接尺寸和主题本文件未读到) |
| content | 横向,内边距 `0 16`,水平居中;内有若干 `colunms`(原名拼写如此)列,列间距由列数平分(页面示例未读到具体间距) |
| 选项 item/datetime-option | 横向,内边距 `0 8`,水平垂直居中,文字行高 24;选项之间的纵向间距 16(列 `gap: 16px`),即一项占 40 |
| 选中项文字 | H7 16/Semibold,`--text-color-primary`(`#141414`) |
| 未选中项文字 | H7 16/Regular,`--text-color-secondary`(`#676A72`) |
| picker-indicator 选中条 | 矩形 343×40,圆角 6px,底色 `#F2F4F7`(`--bg-color-component`),位于选项下面,横向 x=16 |
| mask-top / mask-bottom | 两块 343×48 的白色渐变遮罩(顶部 `#FFFFFF` 到透明,底部方向相反),让上下选项渐隐;顶部遮罩 y=0,底部遮罩 y=136,所以可视滚轮高度约 184 |

## 颜色

| 元素 | HEX | 语义令牌 |
|---|---|---|
| 面板背景 | `#FFFFFF` | `--bg-color-container` |
| 标题、选中项文字 | `#141414` | `--text-color-primary` |
| 未选中项文字 | `#676A72` | `--text-color-secondary` |
| 选中条 | `#F2F4F7` | `--bg-color-component` |
| 遮罩 | `#FFFFFF` → 透明 | 无对应令牌 |

- 没有 hover、按下、禁用状态。
- 选项文字的 `selected=false` 变体颜色取自实例,`selected=true` 变体取自示例中的选中项,两者都没有读到独立的 `empty` 变体样式(未读到)。

## 业务稿使用情况

业务稿和代码里没有用到时间选择器。

## 代码现状

- `src/components/` 里没有 DateTimePicker 组件;滚轮式选择需要自己实现滚动吸附。
