---
inclusion: manual
---

# Dialog 对话框

用途:用于重要的提示、确认或需要用户输入的场景,弹出在页面之上,需要用户处理后才能继续。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Dialog 对话框”,节点 `24386:5278`。包含两个组件集:`Dialog 对话框`(`27360:22241`,18 个变体)和底部按钮区 `item/footer`(`27360:21896`,9 个变体)。

## 变体属性

### Dialog(组件集 `27360:22241`)

| 属性 | 取值 | 说明 |
|---|---|---|
| title | true / false | 是否有标题 |
| content | true / false | 是否有描述内容 |
| input | true / false | 是否带输入框 |
| image | top / middle / `-` | 带图片:top 图片在最上面,middle 图片在标题和描述之间,`-` 没有图片 |
| titleText(组件属性) | 文本,默认 `Dialog Title` | 标题 |
| descriptionsText(组件属性) | 文本,默认 `Descriptions should be kept to three rows as much as possible.` | 描述内容,尽量保持在三行以内 |

数据里的组合(都包含底部按钮区):

| title | content | input | image |
|---|---|---|---|
| true | true | false | - |
| true | false | false | - |
| false | true | false | - |
| true | true | true | - |
| true | false | true | - |
| false | true | true | - |
| true | true | false | top |
| true | true | false | middle |
| false | true | false | top |
| false | true | false | middle |
| true | false | false | top |
| true | false | false | middle |
| true | true | true | top |
| true | true | true | middle |
| false | true | true | top |
| false | true | true | middle |
| true | false | true | top |
| true | false | true | middle |

页面里的分类名:Type 组件类型(Feedback Dialog 反馈类、Confirmation Dialog 确认类、Dialog with Input 输入类、Dialog with Image 带图片、Dialog with Close Button 带关闭按钮)、Style 组件样式(Text Button 文字按钮、Horizontal Base Button 水平基础按钮、Vertical Base Button 垂直基础按钮)。

### 底部按钮区 item/footer(组件集 `27360:21896`)

| 属性 | 取值 | 说明 |
|---|---|---|
| confirm-btn | true / false | 是否有确认按钮 |
| cancel-btn | true / false | 是否有取消按钮 |
| button-layout | horizontal / vertical / `-` | 两个按钮时,水平并排或垂直堆叠;只有一个按钮时为 `-` |
| button-theme | base / text | base 为实心基础按钮;text 为文字按钮(带分割线) |

反馈类对话框只有确认按钮,确认类有取消和确认两个按钮。

## 规格

### 对话框外壳

| 项 | 数值 |
|---|---|
| 宽度 | 311(固定),高度随内容撑开(hug) |
| 背景 | 白色 |
| 圆角 | 12px |
| 布局 | 纵向,内容区在上,按钮区在下 |

### 内容区(content)

| 项 | 数值 |
|---|---|
| 内边距 | 有标题时 `32px 24px 0`(上 右 下);纯描述、纯标题同此 |
| 内边距(描述较长、可滚动的变体) | `24px 24px 0`,整个对话框固定高 400,按钮区贴底 |
| 子元素间距 | 8px(标题与描述之间) |
| 标题 | H6 18/Semibold(18/26),颜色 `#141414`,宽度铺满 |
| 描述 | H7 16/Regular(16/24),颜色 `#676A72`,宽度铺满 |
| 滚动条(长描述时) | 4×64,圆角 2px,`#C8CAD0`,透明度 0.5,在右侧 x=291 |

### 带输入框(input=true)

- 内容区内边距 `32px 24px 24px`,元素间距 16px(标题/描述与输入框之间)。
- 输入框:内边距 `12px 16px`,背景 `#F2F4F7`,圆角 6px,占位文字 H7 16/Regular,颜色 `#8F9195`,文字内容示例 `placeholder`。输入框内部元素间距 10px。
- 只有描述没有标题时,内边距同样为 `32px 24px 24px`。

### 带图片(image=top / middle)

- 图片使用 Image 组件,比例 16:9(组件 `27283:20405`),宽度铺满内容区,`FIT` 填充。
- 内容区内边距 `32px 24px 24px`,元素间距 16px。
- 带图片时,标题和描述所在容器居中对齐、宽度 263(内容区 311 减左右各 24)。
- top / middle 两种位置的具体顺序,按上面属性说明读取;图片与文字之间的精确间距,数据里为 16px。

### 按钮区(item/footer)

#### base 主题

| 布局 | 内边距 | 间距 | 说明 |
|---|---|---|---|
| 单个按钮 | `24px` | — | 按钮宽度铺满 |
| horizontal | `24px` | 12px | 两个按钮并排,各占一半宽度 |
| vertical | `24px` | 12px | 两个按钮上下堆叠,各占整行宽度 |

- 底色白色,没有分割线。
- 按钮用 Button 组件(见 `button.md`)的 medium 尺寸、rectangle 形状、`prefixIcon=false`:高度 40,按钮内边距 `8px 16px`,圆角 6px,文字 H7 16/Semibold,图标间距 4px。
- 确认按钮:base + primary,背景 `#1450F5`,文字白色。
- 取消按钮:base + light,背景 `#F3F6FE`,文字 `#1450F5`。
- 两个按钮时,取消在左(水平)或上(垂直)、确认在右或下,按数据里子元素顺序。

#### text 主题

- 按钮区顶部有 0.5px 分割线,颜色 `#DFE1E8`,仅上边。
- 按钮使用 Button 的 text 变体,large 尺寸:内边距 `16px 20px`,间距 4px,圆角 6px,背景白色,文字 H7 16/Semibold。
- 取消:text + default,文字 `#141414`。确认:text + primary,文字 `#1450F5`。
- 两个按钮水平排列时,中间有一条竖向分割线(Divider 组件,`layout=vertical`,线宽 0.5px,颜色 `#DFE1E8`)。垂直排列时,按钮之间也是分割线,按钮区不再有内边距。

### 关闭按钮(Dialog with Close Button)

- 对话框右上角有关闭图标 `close-M`,22×22,位置距右 8px、距上 8px(311 宽的对话框里 x=281,y=8)。
- 图标颜色数据里没有给出(SVG 填充未读到)。
- 示例里,带关闭按钮的对话框使用水平基础按钮、单个确认按钮、以及 text 按钮三种底部样式。

## 颜色

令牌映射(浅色):`#FFFFFF` = `--bg-color-container`(按钮文字为白色时是 `--text-color-white`);`#141414` = `--text-color-primary`;`#676A72` = `--text-color-secondary`;`#1450F5` = `--brand-color`;`#F3F6FE` = `--brand-color-light`;`#DFE1E8` = `--component-stroke`;`#F2F4F7` = `--bg-color-component`;`#8F9195` = `--text-color-placeholder`;`#C8CAD0` = `--component-border`。

| 部位 | 颜色 | 令牌 |
|---|---|---|
| 对话框背景 | `#FFFFFF` | `--bg-color-container` |
| 标题 | `#141414` | `--text-color-primary` |
| 描述 | `#676A72` | `--text-color-secondary` |
| 确认按钮(base)背景 / 文字 | `#1450F5` / `#FFFFFF` | `--brand-color` / `--text-color-white` |
| 取消按钮(base)背景 / 文字 | `#F3F6FE` / `#1450F5` | `--brand-color-light` / `--brand-color` |
| 文字按钮:取消 / 确认文字 | `#141414` / `#1450F5` | `--text-color-primary` / `--brand-color` |
| 文字按钮区的分割线 | `#DFE1E8` | `--component-stroke` |
| 输入框背景 / 占位文字 | `#F2F4F7` / `#8F9195` | `--bg-color-component` / `--text-color-placeholder` |

## 未读到或不确定

- **遮罩层**:对话框弹出时,背后页面的半透明遮罩颜色和透明度,这个页面没有给出(你之前发的 KFPS 真机截图里,弹窗背后是一层深灰遮罩,但那是真机效果,不是规范值)。
- **阴影**:对话框的投影,数据里没有。
- **弹出和关闭的动画、点遮罩是否关闭**:图稿没有给出。
- **关闭图标颜色**,以及 `Dialog with Close Button` 里图标是否有点击区域扩大。
- **按钮的按下、禁用状态**:对话框页面只用到默认状态,按下和禁用见 `button.md`。
- **图片位置 top 和 middle 的具体样式**:数据里图片和文字的间距、图片是否有圆角,没有逐一核对。
- 对话框在屏幕中的位置(垂直居中)和左右边距(屏宽 375 时每侧 32):按 311 宽度推算,图稿没有直接标注。

## 业务稿使用情况

KFPS 真机截图里有一处:连接方式页的弹窗 “USB device connected, network sharing enabled”,带 Cancel 和 Confirm 两个按钮(水平排列),底下有一层深灰遮罩。设计稿(global partner delivery)里没有对话框,代码里也没有 Dialog 组件。

## 代码现状

- `src/components/` 下没有 Dialog 组件。
- 已有的相关组件:`ActionSheet.vue`(底部弹出的选择面板,规格见 `actionsheet.md`),可参考它的遮罩和弹出方式,但外观不同。
