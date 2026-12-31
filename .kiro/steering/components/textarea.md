---
inclusion: manual
---

# Textarea 多行文本框

用途:用于多行文本的输入,可带字数统计。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Textarea 多行文本框”,节点 `24386:5257`,组件集 `27752:32758`(共 32 个变体)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| layout | horizontal / vertical | 水平:标签在左、文本区在右;垂直:标签在上、文本区在下 |
| Indicator | true / false | 是否显示字数统计(如 `0/500`) |
| disabled | true / false | 不可编辑 |
| lable(原名拼写如此,指标签) | true / false | 是否有标签 |
| fill | true / false | 已输入(显示内容)或未输入(显示占位文字) |
| labelText / placeholderText / fillText / disabledText / maxcharacter(组件属性) | 文本,默认 `Label` / `Placeholder` / `Text|` / `Text` / `0/500` | 标签、占位文字、已输入内容、不可编辑时的文字、字数统计 |

页面里的分类名:Type 组件类型(Basic Textarea 基础多行文本框)、Style 组件样式(Block Style 通栏、Card Style 卡片)、Status 组件状态(Fill 输入中、Uneditable 不可编辑)、Extension 特殊样式(Textarea with label 带标题、External Label Textarea 标签外置、含字数限制)、Horizontal / Vertical Layout(水平、垂直布局)。

## 规格

### 水平布局

| 项 | 数值 |
|---|---|
| 整体 | 宽 375,背景白色,横向,左内边距 16,间距 16;内容靠右下对齐 |
| 内容行(`Content`) | 横向,内边距 `16px 16px 16px 0`,间距 16;底部 0.5px 分割线 `#DFE1E8` |
| 标签 | 宽 81(固定),H7 16/Regular(16/24),`#141414` |
| 文本区(`Wrapper`) | 纵向,间距 8:上面是文字,下面是字数统计 |
| 占位文字 | H7 16/Regular,`#8F9195`,宽度铺满;示例里占位文字带两个换行,表示文本区默认约占三行高 |
| 已输入文字 | H7 16/Regular,`#141414`;光标用 `|` 表示 |
| 字数统计(Indicator=true) | Foot 12/Regular(12/20),`#8F9195`,在文本区右下 |
| 无标签(lable=false) | 去掉标签,文本区铺满,纵向布局,内边距 `16px 16px 16px 0` |

### 垂直布局

- 内容行内边距 `16px 16px 16px 0`,纵向,间距 8。
- 标签在上:Body 14/Regular(14/22),`#141414`;文本区在中间;字数统计在下,右对齐。

### 不可编辑(disabled=true)

- 文字(占位或内容)和字数统计都是 `#ABADB2`;其余同可编辑。

### 卡片样式(Card Style)

- 宽 343,圆角 9px,背景白色;内容同上。

### 标签外置(External Label Textarea)

- 标签在外面上方:宽 343,内边距 `0 0 8px 4px`;文本区带完整描边:1px `#C8CAD0`,圆角 6px。其余同 Input 的外置样式(见 `input.md`)。

## 颜色

令牌映射(浅色):`#FFFFFF` = `--bg-color-container`;`#141414` = `--text-color-primary`;`#8F9195` = `--text-color-placeholder`;`#ABADB2` = `--text-color-disabled`;`#DFE1E8` = `--component-stroke`;`#C8CAD0` = `--component-border`。

| 部位 | 颜色 | 令牌 |
|---|---|---|
| 背景 | `#FFFFFF` | `--bg-color-container` |
| 标签、已输入文字 | `#141414` | `--text-color-primary` |
| 占位文字、字数统计 | `#8F9195` | `--text-color-placeholder` |
| 不可编辑文字、字数统计 | `#ABADB2` | `--text-color-disabled` |
| 行底分割线 | `#DFE1E8` | `--component-stroke` |
| 外置样式描边 | `#C8CAD0` | `--component-border` |

## 未读到或不确定

- 文本区的最小高度、最大高度和自动增高规则:图稿只给了示例,没有写规则(示例里用换行表示约三行)。
- 超出最大字数时的状态(字数变红等):没有给出。
- 输入中的外观(描边、光标颜色):行式样式没有变化;外置样式的聚焦描边参考 Input(不确定是否相同)。
- 卡片样式只在示例里出现一次,圆角 9px 是否统一待确认。

## 业务稿使用情况

业务稿和代码里目前没有 Textarea。UST 的编辑设备信息页会用到(Location Note,最多 50 字,`0/50`)。

## 代码现状

- `src/components/` 下没有 Textarea 组件。
