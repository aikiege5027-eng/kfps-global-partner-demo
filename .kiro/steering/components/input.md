---
inclusion: manual
---

# Input 输入框

用途:用于单行文本的输入,通常放在表单里,一行一个字段。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Input 输入框”,节点 `24386:5249`,组件集 `27296:20465`(共 108 个变体)。相关子组件集:`item/label-horizontal`(`30169:32035`,水平标签)、`item/label-vertical`(`30169:32226`,垂直标签)、`item/suffix`(`27318:21153`,右侧附加元素)、`InputPassword 密码输入框`(`27424:24097`,本文件不展开)。页面还有一个独立的 `Input`(`21293:905`)组件集,是“标签外置输入框”用的,见后文。

## 变体属性(组件集 `27296:20465`)

| 属性 | 取值 | 说明 |
|---|---|---|
| layout | horizontal / vertical / n/a | 标签和输入的排列:horizontal 标签在左、输入在右(同一行);vertical 标签在上、输入在下;n/a 没有标签 |
| label | true / false | 是否有标签 |
| align | left / center / right | 输入内容的对齐方式 |
| suffix | true / false | 右侧是否有附加元素(`item/suffix`) |
| tips | true / false | 内容下方是否有提示文字 |
| disable | true / false | 不可编辑 |
| filled | true / false | 已输入(显示内容)或未输入(显示占位文字) |
| placeholderText / contentText / tipsText / uneditableText(组件属性) | 文本,默认 `placeholder` / `content` / `tips content` / `uneditable` | 占位文字、已输入内容、提示文字、不可编辑时的文字 |

标签的子组件 `item/label-horizontal`、`item/label-vertical`:

| 属性 | 取值 | 说明 |
|---|---|---|
| required | true / false | 必填:标签后面加红色 `*` |
| labelText | 文本,默认 `label` | 标签文字 |
| prefixIcon | true / false | 标签前图标(24×24,组件 `App`) |
| text | true / false | 是否显示标签文字 |

附加元素 `item/suffix`(`27318:21153`)有 5 种:icon(图标)、button(按钮)、text(文字)、link(链接)、image(图片),24×24 起,内容随类型变化。

页面里的分类名:Type 组件类型(Basic Input 基础输入框、Input with Action 带操作输入框、Input with Icon 带图标输入框、Input Type 特定类型输入框)、Style 组件样式(Block Style 通栏、Card Style 卡片)、Status 组件状态(Active 输入中、Success、Warning、Error、Filled 已输入、Uneditable 不可编辑)、Extension 特殊样式(Long Label 信息超长、External Label Input 标签外置输入框),以及 Input Required / Optional(必填、选填)、Horizontal / Vertical Layout(水平、垂直布局)。

## 规格

### 水平布局(layout=horizontal)

| 项 | 数值 |
|---|---|
| 整体 | 宽 375,背景白色,横向布局;左内边距 16,子元素间距 16 |
| 输入行(`input`) | 横向,内边距 `16px 16px 16px 0`,间距 16;没有提示时固定高 56;底部 0.5px 分割线 `#DFE1E8`(仅下边) |
| 标签 | 宽 81(固定),H7 16/Regular(16/24),`#141414`;图标和文字间距 4 |
| 必填标记 | 标签文字后加 ` *`,同样 H7 16/Regular,颜色 `#F51414` |
| 内容 / 占位文字 | H7 16/Regular(16/24),宽度铺满;已输入 `#141414`,占位 `#8F9195`,不可编辑 `#ABADB2` |
| 提示文字(tips=true) | 内容下面另起一行,间距 4,Foot 12/Regular(12/20),`#8F9195`;有提示时输入行高度随内容撑开(hug) |
| 附加元素(suffix=true) | 在行的最右边,24×24,与内容间距 16 |

### 垂直布局(layout=vertical)

- 输入行内边距 `16px 16px 16px 0`,纵向,子元素间距 8。
- 标签在上:Body 14/Regular(14/22),`#141414`,宽度铺满;输入内容在下:H7 16/Regular,颜色同上。
- 其余(分割线、附加元素、提示)同水平布局。

### 无标签(layout=n/a)

只有输入内容一行,没有标签,内边距同上。

### 对齐

align=left / center / right 控制输入内容(以及提示文字)在输入区内的对齐。

### 标签外置输入框(External Label Input,组件集 `21293:905`)

这是更接近网页表单的样式:标签在输入框外面上方,输入框带完整描边。

| 项 | 数值 |
|---|---|
| 标签 | 宽 343,内边距 `0 0 8px 4px`,间距 4;文字 Foot 12/Regular(12/20),`#141414`;必填标记同上 |
| 输入框 | 宽 343,横向,内边距 `12px 16px`,间距 8,背景白色,圆角 6px,描边 1px `#C8CAD0` |
| 占位 / 内容文字 | H7 16/Regular(16/24);占位 `#8F9195` |
| 附加图标 | 24×24,在输入框右侧 |
| 输入中(Active) | 描边 1.5px `#1450F5`,并带投影 `0px 2px 5px 0px rgba(0,0,0,0.1)` |
| 错误(Error) | 描边 1.5px `#F51414`;输入框右侧放 `info-filled` 图标;下方有错误提示:内边距 `8px 0 0 4px`,间距 4,Foot 12/Regular,`#F51414` |

页面还列出了 Success、Warning 状态的标题,但对应示例的描边颜色没有逐一读到,按语义令牌推测为 `--success-color`、`--warning-color`(不确定)。

## 颜色

令牌映射(浅色):`#FFFFFF` = `--bg-color-container`;`#141414` = `--text-color-primary`;`#8F9195` = `--text-color-placeholder`;`#ABADB2` = `--text-color-disabled`;`#DFE1E8` = `--component-stroke`;`#C8CAD0` = `--component-border`;`#1450F5` = `--brand-color`;`#F51414` = `--error-color`。

| 部位 | 颜色 | 令牌 |
|---|---|---|
| 背景 | `#FFFFFF` | `--bg-color-container` |
| 标签 | `#141414` | `--text-color-primary` |
| 已输入内容 | `#141414` | `--text-color-primary` |
| 占位文字、提示文字 | `#8F9195` | `--text-color-placeholder` |
| 不可编辑文字 | `#ABADB2` | `--text-color-disabled` |
| 行底分割线 | `#DFE1E8` | `--component-stroke` |
| 必填 `*`、错误提示 | `#F51414` | `--error-color` |
| 外置输入框描边(默认) | `#C8CAD0` | `--component-border` |
| 外置输入框描边(输入中) | `#1450F5` | `--brand-color` |

## 未读到或不确定

- 附加元素 5 种类型(按钮、链接、文字、图片等)的具体尺寸和颜色没有逐一整理。
- 输入时光标颜色、文字选中色:图稿没有给出。
- 输入框 focus 时,行式输入框(非外置)有没有变化:页面“Active 输入中”示例是外置输入框,行式的变化未读到。
- 密码、验证码、手机号、价格、数量等特定类型输入框:本文件没有展开。
- 卡片样式(Card Style)的圆角:按 Textarea 的示例是 9px,Input 的卡片样式未单独核对。
- 键盘类型、输入长度限制、必填校验:图稿没有给出。

## 业务稿使用情况

业务稿(global partner delivery)和代码里目前没有 Input。UST 的编辑设备信息页会用到(KEN、Address、OEM Serial No.)。

## 代码现状

- `src/components/` 下没有 Input 组件;`src/views/DeviceList.vue` 的搜索框是内联实现,不是它(那是 Search 组件,见 `search.md`)。
