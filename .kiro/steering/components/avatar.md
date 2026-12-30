---
inclusion: manual
---

# Avatar 头像

用途(Figma 说明):用于展示用户头像信息,除了纯展示也可点击进入个人详情等操作。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Avatar 头像”,节点 `24386:5260`,组件集 `26711:7175`(共 18 个变体)。同页另有 AvatarGroup 头像组(组件集 `26722:7669`)和“带徽标的头像”示例(Badge 徽标为独立组件集 `25181:19255`),见末尾说明。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| size | small / medium / large | 页面尺寸名:Small、Medium、Large |
| shape | circle / round | circle 为圆形(圆角 999px);round 为圆角方形(圆角 6px) |
| image | true / false | 图片头像 |
| icon | true / false | 图标头像 |
| text(组件属性) | 文本,默认 `A` | 字符头像的文字 |

页面类型分类(Type 组件类型):Image 图片头像、Text 字符头像、Icon 图标头像、Avatar with Badge 带徽标的头像、Avatar Group 纯展示的头像组、Avatar Group with Operation 带操作的头像组。

属性组合实际只有 3 种内容类型(没有 image 与 icon 同时为 true 的变体):

| image | icon | 类型 |
|---|---|---|
| true | false | 图片头像 |
| false | true | 图标头像 |
| false | false | 字符头像 |

3 种尺寸 × 2 种形状 × 3 种类型 = 18 个变体。

## 规格

| size | 整体尺寸 | 图标头像内边距 | 图标尺寸 | 字符头像文字样式(行高) |
|---|---|---|---|---|
| small | 40×40 | 10px | 20×20 | Body 14/Semibold(22) |
| medium | 48×48 | 12px | 24×24 | H7 16/Semibold(24) |
| large | 64×64 | 16px | 32×32 | H5 20/Semibold(28) |

- 图片头像:图片矩形尺寸等于整体尺寸(40 / 48 / 64),`cover` 填充。
- 图标头像:内边距 + 图标 = 整体尺寸(10+20+10=40,12+24+12=48,16+32+16=64)。图标组件名 `user`。
- 字符头像:固定宽高(40 / 48 / 64),纵向 auto layout,文字垂直居中、水平铺满并居中(small + round 变体的文字为 hug、居中)。
- 圆角:circle 为 999px;round 为 6px,三种尺寸一致。
- 无描边(单独使用时)。

## 颜色

| 类型 | 背景 | 文字或图标 | 语义令牌 |
|---|---|---|---|
| 图片头像 | 图片 | | |
| 图标头像 | `#D0DCFD` | 图标颜色未读到(SVG 填充没有给出) | 背景:`--brand-color-light-hover`(值相同,blue/100),**不确定**:该令牌注释的用途是 hover 效果,同值的 `--brand-color-focus` 也是 `#D0DCFD`,语义令牌里没有“头像底色”;色阶为 blue/100 `--c-blue-100` |
| 字符头像 | `#1450F5` | `#FFFFFF` | 背景 `--brand-color`,文字 `--text-color-white` |

- 数据里没有 hover、按下、禁用状态。

## 业务稿使用情况

个人中心账号行:size=medium、shape=circle、icon=true;内边距 12,底色 `#D0DCFD`,user 图标 24。

## 差异

- 尺寸、内边距、底色、图标尺寸、形状与组件库 `size=medium, shape=circle, image=false, icon=true`(节点 `26711:7173`)一致,没有发现数值差异。
- 图标颜色:业务稿代码设为白色(`color: #fff`),组件库里图标颜色未读到,无法核对。
- 业务稿没有用到的:small、large 尺寸,round 形状,图片头像,字符头像,头像组,带徽标的头像。

## 代码现状

- 组件:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/Avatar.vue`,只实现图标头像(icon=true),属性 `size`(small 40 / medium 48 / large 64)和 `shape`(circle / round)。底色 `--brand-color-light-hover`,图标 `--brand-color`(与实际 App 一致;业务稿是白色,组件库的图标颜色未读到)。
- 未实现:图片头像、字符头像、头像组、带徽标。
- 使用处:`src/views/Profile.vue` 的账号行。
