---
inclusion: always
---

# KFPS for Global Partner 设计规范

本文件是页面和组件的**设计基础**,写页面前先读它。数值全部来自 Figma 文件 [Design Token-China](https://www.figma.com/design/vuD3onrb6PS5UtMrGdgbrA/Design-Token-China)。
以后新增组件或定义,按文末“如何追加”的格式往下加。

> 规则:页面里的颜色、字体、图标一律使用本文件里的令牌,不要手写色值。本文件没有的内容,先标注“规范里没有”再问设计师,不要自行补充。

## 来源与范围

| 章节 | Figma 页面 | 状态 |
|---|---|---|
| 1. 颜色 | 🔑 Design Tokens(语义令牌优先;色阶为 Light-Primitives) | 已定义,页面只实现浅色 |
| 2. 字体 | ✏️ Typography | 已定义 |
| 3. 图标 | 💰Icon | 已定义(清单见 `design-system-icons.md`) |
| 4. 组件 | China Design system for mobile(Figma 文件 EwHKttY9aJIOS7TM3RqGoW) | 已写入 9 个 App 已用组件 + Switch、ActionSheet、Tabs、Dialog、Progress、Input、Textarea、Calendar、DateTimePicker、NoticeBar、Collapse + 2 个系统栏(StatusBar、HomeIndicator,来自 KFPS Mobile),其余约 38 个未写入 |

Figma 里还有 Shadows、Radius、Data Visualization、Illustration 和深色主题(Dark-Primitives),**尚未提取**,需要时再补。

## 1. 颜色

> **优先级**:颜色一律**优先使用下面的“语义令牌”**(Figma:Variables Documentation - Design tokens)。只有语义令牌里没有的颜色,才退回到后面的“色阶”原始值,并在用到时注明。

代码里用 CSS 变量,名称与 Figma 令牌名一致,例如 `var(--brand-color)`、`var(--text-color-secondary)`。定义在 `src/styles/tokens.css`。色阶原始值是 `--c-<色系>-<色阶>`,例如 `var(--c-blue-500)`。

### 语义令牌(优先使用)

深色模式的映射一并记录,目前页面只实现浅色。

**brand 品牌色**

| 令牌 | 用途 | 浅色 | 深色 |
|---|---|---|---|
| `--brand-color` | 品牌主色,用于按钮、重点区域填充等 | `#1450F5` (blue/500) | `#1450F5` (blue/500) |
| `--brand-color-hover` | 鼠标 hover 效果 | `#4373F7` (blue/400) | `#1444C8` (blue/600) |
| `--brand-color-active` | 鼠标点击效果 | `#1444C8` (blue/600) | `#4373F7` (blue/400) |
| `--brand-color-disabled` | 禁用效果 | `#A1B9FB` (blue/200) | `#14389B` (blue/700) |
| `--brand-color-light` | 品牌色浅色,用于次要按钮、标签、选中项背景等 | `#F3F6FE` (blue/50) | `#142041` (blue/900) |
| `--brand-color-light-hover` | 品牌色浅色 hover 效果 | `#D0DCFD` (blue/100) | `#142C6E` (blue/800) |
| `--brand-color-light-active` | 品牌色浅色点击效果 | `#A1B9FB` (blue/200) | `#14389B` (blue/700) |
| `--brand-color-light-disabled` | 品牌色浅色禁用效果 | `#F3F6FE` (blue/50) | `#142041` (blue/900) |
| `--brand-color-focus` | 输入框、选择框等 focus 状态 | `#D0DCFD` (blue/100) | `#142C6E` (blue/800) |

**success 成功**

| 令牌 | 用途 | 浅色 | 深色 |
|---|---|---|---|
| `--success-color` | 成功色,用于成功状态按钮、区域填充、标签背景等 | `#1ED273` (green/500) | `#1ED273` (green/500) |
| `--success-color-hover` | 鼠标 hover 效果 | `#4BDB8F` (green/400) | `#16B662` (green/600) |
| `--success-color-active` | 鼠标点击效果 | `#16B662` (green/600) | `#4BDB8F` (green/400) |
| `--success-color-disabled` | 禁用效果 | `#8CEEBA` (green/200) | `#0F9950` (green/700) |
| `--success-color-light` | 成功色浅色,用于选中背景、标签背景、警告框背景等 | `#DBFBEA` (green/50) | `#055B2E` (green/900) |
| `--success-color-focus` | 成功状态输入框、选择框等 focus 状态 | `#B2F5D2` (green/100) | `#097B3F` (green/800) |

**warning 警告**

| 令牌 | 用途 | 浅色 | 深色 |
|---|---|---|---|
| `--warning-color` | 警示色,用于警告状态按钮、区域填充、标签背景等 | `#F98600` (orange/550) | `#FFA023` (orange/500) |
| `--warning-color-hover` | 鼠标 hover 效果 | `#FFB145` (orange/400) | `#D97019` (orange/600) |
| `--warning-color-active` | 鼠标点击效果 | `#D97019` (orange/600) | `#FFB145` (orange/400) |
| `--warning-color-disabled` | 禁用效果 | `#FFD18D` (orange/200) | `#B34711` (orange/700) |
| `--warning-color-light` | 警示色浅色,用于选中背景、标签背景、警告框背景等 | `#FFF1DB` (orange/50) | `#660C05` (orange/900) |
| `--warning-color-focus` | 警示状态输入框、选择框等 focus 状态 | `#FFE1B3` (orange/100) | `#8C250A` (orange/800) |

**error 错误**

| 令牌 | 用途 | 浅色 | 深色 |
|---|---|---|---|
| `--error-color` | 错误提示色,用于错误状态按钮、区域填充、标签背景等 | `#F51414` (red-UI/500) | `#F51414` (red-UI/500) |
| `--error-color-hover` | 鼠标 hover 效果 | `#F74343` (red-UI/400) | `#C41010` (red-UI/600) |
| `--error-color-active` | 鼠标点击效果 | `#C41010` (red-UI/600) | `#F74343` (red-UI/400) |
| `--error-color-disabled` | 禁用效果 | `#FBA1A1` (red-UI/200) | `#930C0C` (red-UI/700) |
| `--error-color-light` | 错误色浅色,用于选中背景、标签背景、警告框背景等 | `#FEF3F3` (red-UI/50) | 色阶表中没有 red-UI/900(待补) |
| `--error-color-focus` | 错误状态输入框、选择框等 focus 状态 | `#FDD0D0` (red-UI/100) | `#620808` (red-UI/800) |

**grey 背景与边框**

| 令牌 | 用途 | 浅色 | 深色 |
|---|---|---|---|
| `--bg-color-page` | 一级背景色(页面底) | `#F5F7FA` (grey/100) | `#000000` (grey/900) |
| `--bg-color-container` | 二级背景色,卡片背景色 | `#FFFFFF` (grey/0) | `#141414` (grey/800) |
| `--bg-color-container-hover` | 二级背景色,卡片 hover 状态,表格表头、斑马纹背景色 | `#F5F7FA` (grey/100) | `#1D1F26` (grey/775) |
| `--bg-color-container-active` | 二级背景色,卡片点击状态 | `#DFE1E8` (grey/300) | `#333740` (grey/725) |
| `--bg-color-secondarycontainer` | 二级卡片背景色 | `#F5F7FA` (grey/100) | `#1D1F26` (grey/775) |
| `--bg-color-secondarycontainer-hover` | 二级卡片背景色 hover 状态 | `#DFE1E8` (grey/300) | `#333740` (grey/725) |
| `--bg-color-secondarycontainer-active` | 二级卡片背景色点击状态 | `#C8CAD0` (grey/400) | `#676A72` (grey/600) |
| `--bg-color-component` | 次要按钮、标签、组件元素背景等 | `#F2F4F7` (grey/200) | `#262A33` (grey/750) |
| `--bg-color-component-hover` | 组件 hover 状态 | `#DFE1E8` (grey/300) | `#333740` (grey/725) |
| `--bg-color-component-active` | 鼠标点击状态 | `#8F9195` (grey/500) | `#8F9195` (grey/500) |
| `--bg-color-component-disabled` | 组件 disabled 状态 | `#F2F4F7` (grey/200) | `#262A33` (grey/750) |
| `--component-stroke` | 分割线 | `#DFE1E8` (grey/300) | `#333740` (grey/725) |
| `--component-border` | 边框、描边 | `#C8CAD0` (grey/400) | `#676A72` (grey/600) |

**text 文字**

| 令牌 | 用途 | 浅色 | 深色 |
|---|---|---|---|
| `--text-color-primary` | 主要字体颜色 | `#141414` (grey/800) | `#FFFFFF` (grey/0) |
| `--text-color-secondary` | 次要字体颜色 | `#676A72` (grey/600) | `#F2F4F7` (grey/200) |
| `--text-color-placeholder` | 提示字体颜色 | `#8F9195` (grey/500) | `#8F9195` (grey/500) |
| `--text-color-disabled` | 禁用字体颜色 | `#ABADB2` (grey/450) | `#676A72` (grey/600) |
| `--text-color-white` | 白色字体 | `#FFFFFF` (grey/0) | `#FFFFFF` (grey/0) |
| `--text-color-brand` | 强调色字体颜色 | `#1450F5` (blue/500) | `#1450F5` (blue/500) |
| `--text-color-link` | 链接字体颜色 | `#1450F5` (blue/500) | `#1450F5` (blue/500) |

### 原始色板(语义令牌里没有时才使用)

#### 品牌与语义色(原始值)

| 用途 | Figma 名称 | HEX | CSS 变量 |
|---|---|---|---|
| 品牌主色 / 链接 / 选中 | blue/500(KONE Blue) | `#1450F5` | `--c-blue-500` |
| 成功 | green/500 | `#1ED273` | `--c-green-500` |
| 警告 | orange/550 | `#F98600` | `--c-orange-550` |
| 警示(界面) | red-UI/500 | `#F51414` | `--c-red-ui-500` |
| 警示(品牌) | red-brand/500 | `#FF5F28` | `--c-red-brand-500` |
| 警示 | purple/500 | `#5654FC` | `--c-purple-500` |
| 警示 | yellow/500 | `#FBB500` | `--c-yellow-500` |
| 背景(页面底) | White | `#FFFFFF` | `--c-grey-0` |
| 文字、按钮背景 | Black | `#141414` | `--c-grey-800` |

### 文字与背景(Grayscale)

| Figma 名称 | HEX |
|---|---|
| 100 Text | `#141414` |
| 200 Inactive | `#6D6F72` |
| 300 Disabled | `#8F9195` |
| 800 BG Primary | `#FFFFFF` |

### 辅助背景色(Secondary Colors)

Sand `#F3EEE6` · Yellow `#FFE141` · Light Blue `#D2F5FF` · Pink `#FFCDD7` · Green `#AAE1C8`

### 色阶

| 色系 | 色阶(色阶编号: HEX) |
|---|---|
| `blue` | 900: `#142041` · 800: `#142C6E` · 700: `#14389B` · 600: `#1444C8` · 500: `#1450F5` · 400: `#4373F7` · 300: `#7296F9` · 200: `#A1B9FB` · 100: `#D0DCFD` · 70: `#E7EDFE` · 50: `#F3F6FE` · 10: `#F8FAFF` |
| `green` | 900: `#055B2E` · 800: `#097B3F` · 700: `#0F9950` · 600: `#16B662` · 500: `#1ED273` · 400: `#4BDB8F` · 300: `#66E6A2` · 200: `#8CEEBA` · 100: `#B2F5D2` · 50: `#DBFBEA` |
| `orange` | 900: `#660C05` · 800: `#8C250A` · 700: `#B34711` · 600: `#D97019` · 550: `#F98600` · 500: `#FFA023` · 400: `#FFB145` · 300: `#FFC168` · 200: `#FFD18D` · 100: `#FFE1B3` · 50: `#FFF1DB` |
| `red-ui` | 800: `#620808` · 700: `#930C0C` · 600: `#C41010` · 500: `#F51414` · 400: `#F74343` · 300: `#F97272` · 200: `#FBA1A1` · 100: `#FDD0D0` · 50: `#FEF3F3` |
| `red-brand` | 900: `#660721` · 800: `#8C0D1D` · 700: `#B31515` · 600: `#D9371D` · 500: `#FF5F28` · 400: `#FF7949` · 300: `#FF936B` · 200: `#FFAE8F` · 100: `#FFC9B5` · 50: `#FFE5DC` |
| `purple` | 900: `#26258C` · 800: `#312FA9` · 700: `#3C3BC6` · 600: `#4947E2` · 500: `#5654FC` · 400: `#706EFF` · 300: `#8B8AFF` · 200: `#A7A6FF` · 100: `#C5C4FF` · 50: `#E3E3FF` |
| `yellow` | 800: `#644800` · 700: `#976D00` · 600: `#C99100` · 500: `#FBB500` · 400: `#FCC433` · 300: `#FDD366` · 200: `#FDE199` · 100: `#FEF0CC` |
| `grey` | 900: `#000000` · 800: `#141414` · 775: `#1D1F26` · 750: `#262A33` · 725: `#333740` · 700: `#43464F` · 600: `#676A72` · 500: `#8F9195` · 450: `#ABADB2` · 400: `#C8CAD0` · 350: `#D5D7DE` · 300: `#DFE1E8` · 250: `#EAECF1` · 200: `#F2F4F7` · 100: `#F5F7FA` · 50: `#FAFBFC` · 0: `#FFFFFF` |

### 与现有页面稿的差异(待设计师确认)

业务稿(global partner delivery)里的颜色和语义令牌对照:

- 次要文字 `#676A72` = `text-color-secondary`(grey/600),一致。规范 Grayscale 表里写的 `#6D6F72` 与语义令牌不同,**以语义令牌为准**。
- 页面底 `#F5F7FA` = `bg-color-page`;卡片白底 = `bg-color-container`;分割线 `#DFE1E8` = `component-stroke`;占位文字 `#8F9195` = `text-color-placeholder`;品牌蓝 `#1450F5` = `brand-color`;浅蓝底 `#F3F6FE` = `brand-color-light`。均一致。
- 在线绿 `#1ED273` = `success-color`;离线橙 `#F98600` = `warning-color`;退出登录红 `#F51414` = `error-color`。均一致。
- Connect 页四个图标底色(蓝 `#4373F7`、橙 `#FA9E33`、绿、紫 `#7876FD`)不在语义令牌里。橙和紫与色阶也不完全一致(orange/500 是 `#FFA023`,purple/400 是 `#706EFF`),目前保持业务稿的值,待设计师确认。

### Connect 页稿(KFPS开发专用)用到的、不在 China 语义令牌里的颜色

来源:Figma 文件 KFPS开发专用(fileKey `FQ4YXgfJJNXZy7JpGcJKJd`,node `29437:20250`)。目前以局部变量写在 `src/styles/tokens.css` 末尾,待设计师对齐后再并入语义令牌:

| 变量 | HEX | Figma 名称 | 用在哪里 |
|---|---|---|---|
| `--kfps-gray-1` | `#11161A` | Light/Gray/Gray-1 | 区块标题 |
| `--kfps-gray-3` | `#262E33` | Light/Gray/Gray-3 | 页面大标题、卡片文字 |
| `--kfps-gray-5` | `#566066` | Light/Gray/Gray-5 | 副标题 |
| `--kfps-bg-blue2` | `#F7F9FE` | Light/Background/Blue2 | 功能卡片底色 |

Connect 页的功能区域以实际 App(Ver 3.17.0 录屏和截图)为准,内容放在 `src/data/connect.js`:设备连接 4 项(KCE / 群控 / LCE / 扶梯),工具管理 15 项,右上角有“问题反馈”链接和“功能排序”按钮,没有“申请设备权限”按钮,也没有“配件管理”区块。版式、卡片样式和图标沿用上面这张 Figma 稿。工具图标里 `--kfps-blue-5` `#4373F7`、`--kfps-orange-5` `#FA9E33`、`--kfps-purple-5` `#7876FD` 不在语义令牌里,同样挂在 tokens.css 末尾。

另外:这张稿的页面底色是白色(`--bg-color-container`),其他页面是 `--bg-color-page`;稿里和实际 App 都没有底部 TabBar,代码里也不显示(路由没有 meta.tab),左上角返回箭头回到上一页。

## 2. 字体

- 设计:使用苹方(PingFang SC),字重为 Regular、Medium、Semibold。
- 开发:参考字重和行高,调用系统字体(CSS 里是 `--font-sans`,PingFang SC 在前,其余系统字体兜底)。
- 命名规则:`<级别> <字号>/<字重>`,例如 `H7 16/Medium`。CSS 类名是 `.t-` 加小写,例如 `.t-h7-16-medium`。

| 样式名 | 字重 | 字号 | 行高 | CSS 类 |
|---|---|---|---|---|
| Foot 10/Regular | Regular | 10 | 16 | `.t-foot-10-regular` |
| Foot 10/Medium | Medium | 10 | 16 | `.t-foot-10-medium` |
| Foot 10/Semibold | Semibold | 10 | 16 | `.t-foot-10-semibold` |
| Foot 12/Regular | Regular | 12 | 20 | `.t-foot-12-regular` |
| Foot 12/Medium | Medium | 12 | 20 | `.t-foot-12-medium` |
| Foot 12/Semibold | Semibold | 12 | 20 | `.t-foot-12-semibold` |
| Body 14/Regular | Regular | 14 | 22 | `.t-body-14-regular` |
| Body 14/Medium | Medium | 14 | 22 | `.t-body-14-medium` |
| Body 14/Semibold | Semibold | 14 | 22 | `.t-body-14-semibold` |
| H7 16/Regular | Regular | 16 | 24 | `.t-h7-16-regular` |
| H7 16/Medium | Medium | 16 | 24 | `.t-h7-16-medium` |
| H7 16/Semibold | Semibold | 16 | 24 | `.t-h7-16-semibold` |
| H6 18/Regular | Regular | 18 | 26 | `.t-h6-18-regular` |
| H6 18/Medium | Medium | 18 | 26 | `.t-h6-18-medium` |
| H6 18/Semibold | Semibold | 18 | 26 | `.t-h6-18-semibold` |
| H5 20/Regular | Regular | 20 | 28 | `.t-h5-20-regular` |
| H5 20/Medium | Medium | 20 | 28 | `.t-h5-20-medium` |
| H5 20/Semibold | Semibold | 20 | 28 | `.t-h5-20-semibold` |
| H4 24/Regular | Regular | 24 | 32 | `.t-h4-24-regular` |
| H4 24/Medium | Medium | 24 | 32 | `.t-h4-24-medium` |
| H4 24/Semibold | Semibold | 24 | 32 | `.t-h4-24-semibold` |
| H3 28/Regular | Regular | 28 | 36 | `.t-h3-28-regular` |
| H3 28/Medium | Medium | 28 | 36 | `.t-h3-28-medium` |
| H3 28/Semibold | Semibold | 28 | 36 | `.t-h3-28-semibold` |
| H2 30/Regular | Regular | 30 | 44 | `.t-h2-30-regular` |
| H2 30/Medium | Medium | 30 | 44 | `.t-h2-30-medium` |
| H2 30/Semibold | Semibold | 30 | 44 | `.t-h2-30-semibold` |
| H1 38/Regular | Regular | 38 | 56 | `.t-h1-38-regular` |
| H1 38/Medium | Medium | 38 | 56 | `.t-h1-38-medium` |
| H1 38/Semibold | Semibold | 38 | 56 | `.t-h1-38-semibold` |
| Headline/small | Semibold | 24 | 32 | `.t-headline-small` |
| Headline/medium | Semibold | 28 | 36 | `.t-headline-medium` |
| Headline/large | Semibold | 36 | 44 | `.t-headline-large` |
| Display/medium | Semibold | 48 | 56 | `.t-display-medium` |
| Display/large | Semibold | 64 | 72 | `.t-display-large` |

规范里另有下划线、删除线、圆点样式(Body 14、H7 16、Foot 12 的 underline / strikethrough / dot),暂未生成 CSS 类。

## 3. 图标

- 基础尺寸:**16×16**,线性图标和 `-filled` 填充图标成对出现。
- 规范备注:**图标与开发一致**,命名以 Figma 为准,不要自行改名。
- 分类(Figma 里的分组标签):基础、建筑、开发、操作、电梯、箭头、自然、角色、设备/工具。
- 命名习惯:线性 `name`,填充 `name-filled`(个别拼写为 `-filed`,以 Figma 原名为准)。
- 全部 395 个图标(去重后)的名称见 `.kiro/steering/design-system-icons.md`。
- 当前代码里 `src/components/Icon.vue` 的图标是**占位图标**,不是规范图标。接入规范图标时,从 Figma 导出 SVG 放到 `src/assets/icons/`,再替换占位表。
- 设计稿里“金刚区 icon 设计规范”在 Design Tokens 页的“使用方法”画板中,尚未提取。

## 4. 组件

来源:Figma 文件 [China Design system for mobile](https://www.figma.com/design/EwHKttY9aJIOS7TM3RqGoW/China-Design-system-for-mobile)(基于 TDesign 的移动端组件库)。
每个组件一个文件,放在 `.kiro/steering/components/`,需要用时在对话里引用,例如 `#button`。组件规格里的颜色优先写语义令牌。

### 已写入(App 已用到)

| 组件 | 文件 | Figma 节点 | 业务稿用在哪里 | 代码位置 |
|---|---|---|---|---|
| Button 按钮 | `components/button.md` | 24317:5233 | 个人中心 Log Out | `src/views/Profile.vue`(原生写法) |
| Link 链接 | `components/link.md` | 24385:5235 | 设备详情 Refresh | `src/views/DeviceDetail.vue` |
| Divider 分割线 | `components/divider.md` | 24385:5233 | Cell 内 0.5px 底线 | 无独立组件 |
| StatusBar 顶部状态栏 | `components/statusbar.md` | KFPS Mobile `I296:2962;1:374` | 所有页面最顶部(App.vue 统一提供) | `src/components/StatusBar.vue` |
| NavBar 导航栏 | `components/navbar.md` | 24386:5240 | 所有页面顶部(唯一标题栏入口,见“页面约定”) | `src/components/NavBar.vue` |
| TabBar 底部标签栏 | `components/tabbar.md` | 24386:5242 | 三个 Tab 页底部(唯一底部栏入口,见“页面约定”) | `src/components/TabBar.vue` |
| Tabs 选项卡 | `components/tabs.md` | 24386:5243 | 暂无(`src/components/Tabs.vue` 已实现 normal / tag 主题,UST 页面试用后移除) | `src/components/Tabs.vue` |
| Dialog 对话框 | `components/dialog.md` | 24386:5278 | UST 点 Connect 后的 USB 访问确认 | `src/components/Dialog.vue` |
| Progress 进度条 | `components/progress.md` | 24386:5271 | UST 连接进程页(用的是业务稿自己的 4px 进度条,不是这个组件) | 无(页面内联) |
| Input 输入框 | `components/input.md` | 24386:5249 | UST 编辑设备信息页(KEN、Address、OEM Serial No.) | `src/components/Input.vue` |
| Textarea 多行文本框 | `components/textarea.md` | 24386:5257 | UST 编辑设备信息页(Location Note) | `src/components/Textarea.vue` |
| NoticeBar 公告栏 | `components/noticebar.md` | 24386:5282 | UST Unit Info 页 Control System 卡片里的提示(目前内联,未用组件) | 无(`src/views/UstUnit.vue` 内联 `.tip`) |
| HomeIndicator 底部 Bar | `components/homeindicator.md` | KFPS Mobile `296:3003` | 所有页面最底部(App.vue 统一提供) | `src/components/HomeIndicator.vue` |
| Search 搜索框 | `components/search.md` | 24386:5253 | Device 页 | `src/views/DeviceList.vue` 内联 |
| Tag 标签 | `components/tag.md` | 24386:5275 | 设备状态、24/7 | `src/components/Tag.vue` |
| Cell 单元格 | `components/cell.md` | 24386:5263 | 个人中心列表 | `src/views/Profile.vue` 内联 |
| Avatar 头像 | `components/avatar.md` | 24386:5260 | 个人中心账号行 | `src/views/Profile.vue` 内联 |
| Calendar 日历 | `components/calendar.md` | 24386:5262 | UST Fault Log 日期时间筛选(可选择时间区间) | `src/components/Calendar.vue` |
| Collapse 折叠面板 | `components/collapse.md` | 24386:5265 | UST Parameters 参数分类(卡片样式、手风琴式) | `src/components/Collapse.vue` |
| DateTimePicker 时间选择器 | `components/datetimepicker.md` | 24386:5248 | 暂未使用 | 无 |
| Switch 开关 | `components/switch.md` | 26642:6479 | 个人中心“深色模式” | `src/components/Switch.vue` |
| ActionSheet 动作面板 | `components/actionsheet.md` | 24386:5277 | 个人中心“语言”选择(另有演示页 `/#/demo/action-sheet`) | `src/components/ActionSheet.vue` |

### 尚未写入的组件库页面(需要时再补)

- 基础:Fab 悬浮按钮
- 导航:BackTop、Drawer、Indexes、SideBar、Steps
- 输入:Cascader、Checkbox、Picker、Rate、Radio、Slider、Stepper、Upload、TreeSelect
- 数据展示:Badge、CountDown、DropdownMenu、Empty、Footer、Grid、Image、ImageViewer、Result、Skeleton、Swiper
- 反馈:Loading、Message、Popup、PullDownRefresh、SwipeCell、Toast
- 其他页面:Styles 全局样式、Template 页面模版、手势模版

### 业务稿与组件库不一致(待设计师确认)

| 组件 | 业务稿 | 组件库 | 说明 |
|---|---|---|---|
| Button(Log Out) | 标 large,实际高 40、内边距 `8px 24px`、圆角 4px | large 高 48、`12px 20px`、圆角 6px;medium 高 40、`8px 16px`、圆角 6px | 数值更接近 medium,应按哪个为准 |
| Search | 内层白色 | 内层 `#F2F4F7` | |
| Tag(24/7) | 圆角 3px | lightOutline + primary 为 4px | 组件库内部也有 3px 与 4px 混用 |
| Cell | 元素间距统一 12px;账号名 16px、字重 600 | 文字区与右侧区间距 16px,note 与箭头间距 4px;标题 H7 16/Regular | 个人信息页已向实际 App 靠拢:账号名半粗、图标用 `--brand-color`、整页白底;间距按组件库 |
| NavBar 小程序型 | 标题 Inter | H6 18/Semibold(PingFang SC);右侧另有 87×32 胶囊 | 业务稿未画胶囊 |
| TabBar | ~~高 64,带 24px Home 横条~~ | 高度由内容撑开(8+40+8=56);没有 Home 横条 | **已按组件库修改**:高度 56,Home 横条改由 HomeIndicator 提供 |

另有几处数据读不到,各组件文件里已标“未读到”:Tag 和 Avatar 的图标颜色、Cell 必填标记颜色、各组件的 hover 和按下状态等。

## 页面约定

> 以下约定对现有页面和所有新增页面都适用。

1. **顶部标题栏只用 `NavBar` 组件**(`src/components/NavBar.vue`,规格见 `components/navbar.md`)。新页面不要自己写标题栏、返回箭头或标题文字,也不要复制一份改样式。
   - `title`:标题,H6 18/Semibold,居中;不传则不显示标题。
   - `back`:是否显示返回箭头(默认显示)。Tab 一级页面(Device、Connect、Profile)不显示,传 `:back="false"`。
   - `type`:`middle` 居中(默认)或 `left` 靠左(标题 x=44)。
   - `transparent`:页面顶部有渐变或背景图时用,让背景透出来;默认是规范的白底。
   - `#right` 插槽:右侧图标区,靠右 16px、顶部对齐。
2. 导航栏的新变体(大标题 `size=large`、搜索 `search`、关闭 `close`、首页图标 `homeIcon` 等)**先在 `NavBar.vue` 里加属性**,再在页面里使用,不要在页面里单独实现。
3. **顶部状态栏和底部 Bar 每个页面都有,由 `App.vue` 统一提供**(`StatusBar.vue` 44 高、`HomeIndicator.vue` 34 高,规格见 `components/statusbar.md`、`components/homeindicator.md`)。页面里不要再画状态栏或底部横条。
   - 页面内容区从状态栏下方开始(`.view` 已留出 `--status-h`)。
   - 页面底部已留出 `--home-indicator-h`;Tab 页额外留出 TabBar 高度。新页面用 `.page-scroll` 作为滚动容器即可自动获得这些留白。
4. **底部标签栏只用 `TabBar` 组件**(`src/components/TabBar.vue`,规格见 `components/tabbar.md`),由 `App.vue` 统一渲染。页面要显示 TabBar,在 `src/router/index.js` 给路由加 `meta.tab`(值为高亮项的 key),不要在页面里自己画底部栏。
   - 当前变体:item=3、layout=horizontal、theme=tag、shape=normal;高度随内容撑开,为 56。
   - 增减 Tab、加徽标、换成纯文字或悬浮胶囊型等,先在 `TabBar.vue` 里按组件库实现,再在页面使用。
5. 页面底色默认 `--bg-color-page`;需要白底的页面,在 `src/router/index.js` 里给路由加 `meta.bg`。

6. **多语言**:目前设备页、连接页、功能排序页、个人信息页和底部 TabBar 支持多语言(设备页的设备名和状态标签在中英文界面里都是英文,这是实际 App 的做法)(连接页的英文取自实际 App 英文版截图,保留了原文里的拼写,如 connnection、resloving;其他语言的连接页文案暂时回退到英文)(`src/i18n.js`:中文、English、Français、Italiano、Deutsch、Español、Suomi,默认中文;个人信息页点“语言”弹出动作面板切换)。法、意、德、西、芬兰语的文案是补的翻译,待确认。新增文案时在 `i18n.js` 里补各语言,页面里用 `t('key')`,不要把中文或英文写死在页面里。其余页面暂时仍是英文,待统一翻译。

## 如何追加

1. 在“来源与范围”表里加一行(或更新状态)。
2. 新规范放进新的编号章节(5. 组件、6. 圆角……),每条写清:名称、Figma 来源、数值、CSS 变量或类名。
3. 对应的 CSS 写进 `src/styles/tokens.css`,保持本文件与 CSS 一致。
4. 如果新内容和旧页面不一致,写进对应章节的“差异”小节,不要直接改页面。
