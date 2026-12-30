---
inclusion: manual
---

# Cell 单元格

用途(Figma 说明):用于各个类别行的信息展示。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Cell 单元格”,节点 `24386:5263`,组件集 `26934:12017`。页面里还有它引用的子组件集:`item/note`(`26914:11960`)、`item/image`(`27079:14086`),以及 Badge 徽标、Switch 开关、Avatar 头像(各自有独立页面)。

## 变体属性

Cell 组件集的 7 个属性都是布尔值:

| 属性 | 取值 | 说明 |
|---|---|---|
| arrow | true / false | 右侧是否有 chevron-right 箭头图标 |
| description | true / false | 是否有第二行描述文字(多行单元格) |
| leftIcon | true / false | 左侧是否有 24 图标(图标组件 `app`) |
| note | true / false | 右侧是否有 note 内容,内容由 `item/note` 决定(见下) |
| required | true / false | 标题后是否带 `*` 必填标记 |
| bordered | true / false | 是否有底边线 |
| image | true / false | 左侧是否有图片/头像(`item/image`) |

文本属性:`headlineText`(默认 `Headline`)、`descriptionText`(默认 `This is a long text description`)。

页面分类:Type 组件类型分 Single Row 单行单元格、Multi Row 多行单元格;Style 组件样式分 Block Style 通栏样式、Card Style 卡片样式。

子组件 `item/note`(右侧 note 位置放什么):

| 属性 | 取值 | 内容 |
|---|---|---|
| switch / text / badge | 三者只有一个为 true | switch=true:Switch 开关(45×28);text=true:文字(默认 `Note text`,属性名 `note text`);badge=true:Badge 徽标(红底数字,示例 `16`) |

子组件 `item/image`:

| 属性 | 取值 | 内容 |
|---|---|---|
| image / avatar | 二选一 | image=true:矩形图片(圆角 8px,内边距 10px);avatar=false 时用 Avatar 头像(见 `avatar.md`,示例为 size=medium、shape=circle、image=true,48×48) |

变体数量:组件集内变体名按上面 7 个属性组合,本次未逐一统计总数(未读到总数)。

## 规格

整体:宽 375(固定),高度 hug,背景白色,左内边距 16(`padding: 0 0 0 16px`),纵向 auto layout。底边线画在内层行容器上,所以线从左内边距之后开始。

| 项 | 数值 |
|---|---|
| 行容器内边距 | `16px 16px 16px 0`(上 右 下 左) |
| 行容器间距 | 16px(左右主要区域之间:内容区与右侧 Operation 区) |
| 内容区(Content,图标/图片 + 文字)间距 | 12px |
| 右侧 Operation 区间距 | 4px(note 与 chevron-right 之间);note 为 switch 且无箭头时为 16px |
| 单行最小高度 | 56(16 + 24 行高 + 16,有一个变体的行容器固定高 56) |
| 左图标 | 24×24(组件 `app`) |
| 箭头图标 | 24×24(组件 `chevron-right`) |
| 头像 | 48×48(圆形,见 `avatar.md`) |
| 标题文字 | H7 16/Regular(行高 24),水平方向铺满 |
| 描述文字 | Body 14/Regular(行高 22) |
| note 文字 | H7 16/Regular |
| 多行(description=true)文字间距 | 无图标/图片时标题与描述间距 2px;有左图标或图片时 4px |
| 多行有左图标时 | 图标与文字区间距 16px(顶部对齐,不垂直居中) |
| 必填标记 | 标题后追加文本 ` *`(标题样式相同,单独一个文本节点) |
| 底边线 | 0.5px,仅底边(`0px 0px 0.5px`);bordered=false 时没有描边 |

页面里的两种展示样式:

- Block 通栏样式:单元格直接铺满,上下各 24px 的背景容器(演示背景 `#C8CAD0`)。
- Card 卡片样式:演示容器内边距 `24px 16px`,里面 wrapper 圆角 9px。Cell 本身不变。

## 颜色

| 元素 | HEX | 语义令牌 |
|---|---|---|
| 背景 | `#FFFFFF` | `--bg-color-container` |
| 标题文字 | `#141414` | `--text-color-primary` |
| 描述文字 | `#676A72` | `--text-color-secondary` |
| note 文字 | `#8F9195` | `--text-color-placeholder` |
| 底边线 | `#DFE1E8` | `--component-stroke` |
| 必填标记 `*` 文字色 | 数据里该文本节点填充 `#141414`,但文本带内联样式(`ts1`),实际颜色未读到 | 未读到 |
| 左图标、箭头图标颜色 | 图标是 SVG,填充未读到 | 未读到 |
| Badge 底 | `#F51414` | `--error-color` |
| Badge 数字 | `#FFFFFF`,Foot 10/Semibold | `--text-color-white` |
| Switch 开启 | `#1450F5` | `--brand-color` |

- 数据里没有 hover、按下、禁用状态(Cell 没有对应属性)。
- 令牌映射不确定的地方:`#FFFFFF` 背景在语义令牌里有 `--bg-color-container`(二级背景/卡片背景),本文件按它写,没有看到设计稿里写明令牌名。

## 业务稿使用情况

业务稿用在个人中心(Profile):

- 整行宽 375,左 padding 16,内容 `padding: 16px 16px 16px 0`,内容间距 12,底边线 0.5px `#DFE1E8`。
- 行内:左图标 24、文字 16px、右侧 note 文字 `#8F9195`、chevron-right。
- 已用的行:Feedback(图标 + 箭头)、Language(图标 + note + 箭头)、App Version(图标 + note,无箭头)、账号行(头像 + 账号名)。

## 差异

- **右侧间距**:业务稿整行用同一个 12px 间距(文字与 note、note 与 chevron-right 之间都是 12px);组件库里文字区与右侧 Operation 区之间是 16px,note 与箭头之间是 4px。左图标与文字间距 12 一致。
- **账号行**:业务稿账号名样式为 16px、字重 600(Semibold),组件库标题是 H7 16/Regular;组件库里对应的写法是 image=true(头像 + 标题),标题字重 Regular。待设计师确认账号名是否特意加粗。
- **note 文字**:业务稿用 `#8F9195`、16px,与组件库 note(text=true)一致。
- **图标色**:业务稿账号行头像里 user 图标用白色(`color: #fff`),组件库头像图标颜色未读到,无法核对。
- 业务稿用到的 note 只有文字型;组件库另有 Switch、Badge 型 note,以及 description、required、image(列表项头像)等写法,业务稿未用。
- 行高:业务稿每行内容为 24px 行高加上下各 16,总高 56,与组件库一致。

## 代码现状

- 组件:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/Cell.vue`。属性 `title`、`icon`(左图标,24×24)、`note`、`arrow`、`bordered`;插槽 `left`(如头像)、`right`(如 Switch)。数值按本文件:左内边距 16,内容区 `16px 16px 16px 0`,内容区与右侧区间距 16,图标与文字间距 12,note 与箭头间距 4,最小高 56,标题和 note 都是 H7 16/Regular,底边线 0.5px `--component-stroke`。
- 已使用:个人信息页(`src/views/Profile.vue`)。账号行用 `Avatar` 组件(`src/components/Avatar.vue`),标题字重按组件库用 Regular(业务稿是 600,仍待设计师确认)。
- 图标走 `src/components/Icon.vue`:`src/assets/icons/<名称>.svg` 有对应文件就用 Figma 规范图标(颜色跟随文字色),没有才回退到占位图标。
- 与实际 App 对齐(个人信息页):分割线左右都留 16px(组件库是右侧通到页面边缘,实际 App 不通);账号名用 `strong`(H7 16/Semibold);左图标颜色用 `iconColor`,个人信息页传 `--brand-color`(实际 App 的图标是蓝色,组件库里图标颜色未读到);页面底色整页白色(路由 `meta.bg`)。
- 未实现:description 多行、required、image 列表项头像、note 为 badge、通栏/卡片两种展示样式。
