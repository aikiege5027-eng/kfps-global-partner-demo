---
inclusion: manual
---

# NavBar 导航栏

用途(Figma 说明):用于不同页面之间切换或者跳转,位于内容区的上方,系统状态栏的下方。
来源:Figma 文件 China Design system for mobile(`EwHKttY9aJIOS7TM3RqGoW`),页面“NavBar 导航栏”,节点 `24386:5240`。

组件库里有两个独立的组件集:`NavBar 导航栏 - H5`(`27445:26679`)和 `NavBar 导航栏 - mini program小程序`(`27376:24135`)。两者都是 375×48,白底 `#FFFFFF`,文本属性 `text` 默认值 `Title text`。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| title | true / false | 是否显示标题(两个组件集都有) |
| leftArrow | true / false | 是否显示返回箭头 chevron-left |
| homeIcon | true / false | 是否显示 house 首页图标(H5:在右侧 `right` 组内;小程序:左侧胶囊内) |
| size | default / large | large 高 104,多出一行 H3 28/Semibold 大标题(`Title text`),并出现 H7 16/Regular 的 `Back` 文字 |
| type | middle / left | 标题居中 / 靠左(靠左时标题 x=44) |
| search | true / false | 是否带搜索框(两个组件集都有) |
| image | true / false | 是否带 KONE 图片(仅小程序组件集) |
| close | true / false | 是否带关闭图标 close-M(仅 H5 组件集) |

组合数:两个组件集的属性值见上,具体有哪些组合以 Figma 为准,此处不逐一列出。

## 规格

通用:

| 项 | 数值 |
|---|---|
| 尺寸 | 宽 375,高 48(size=large 时高 104) |
| 背景 | `#FFFFFF`;“自定义颜色”示例里底色可换成 `#1450F5`,标题和图标变白 |
| 标题文字 | H6 18/Semibold(PingFang SC,字号 18,行高 26),颜色 `#141414`;居中时文本框 77×26,x=149,y=11 |
| 靠左标题 | 文本样式 H6 18/Semibold,对齐方式为左,x=44,y=11 |
| 返回箭头 | chevron-left,24×24,x=12,y=12 |
| 大标题(size=large) | H3 28/Semibold(字号 28,行高 36),x=20,y=52,颜色 `#141414` |
| Back 文字(size=large) | H7 16/Regular(字号 16,行高 24),颜色 `#141414`,小程序 x=40,H5 x=44,y=12 |

H5 组件集:

| 项 | 数值 |
|---|---|
| 右侧图标组 `right` | 横排,间距 12,x=303,y=12;图标 house、more-2 各 24×24 |
| 更多图标 more-2 单独出现时 | 24×24,x=339,y=12 |
| 左侧图标组(带 close 时) | 横排,间距 12,x=12,y=12;chevron-left 与 close-M 各 24×24 |

小程序组件集:

| 项 | 数值 |
|---|---|
| 右侧胶囊 `capsule` | 87×32,x=276,y=8;内边距 6px 13px,间距 13;描边 0.5px `#DFE1E8`,圆角 16;内含 More 图标(18×6)、1 宽分割线、椭圆形图标(16×16) |
| 左侧胶囊(homeIcon=true) | 88×32,x=12,y=8;内边距 6px 12px,间距 12;描边 0.5px `#DFE1E8`,圆角 999;内含 chevron-left(20×20)、分割线(20 高)、house(20×20) |
| image=true 的图片区 | KONE 图标 61.37×24,容器高 24,内边距 10px 0,x=12,y=12 |

带搜索(search=true)的左侧搜索区:

| 项 | 数值 |
|---|---|
| 容器 `left note` | 内边距 8px 0,间距 8,x=12,y=0;H5 里固定宽 248,小程序里 hug |
| 搜索胶囊 | 高 32,内边距 0 12,间距 4,圆角 999,填充 `#F2F4F7`;小程序里宽 221,H5 里宽度为 fill |
| 搜索图标 | search,20×20 |
| 占位文字 | Body 14/Regular(字号 14,行高 22),颜色 `#8F9195`,文案 `Search` |

状态栏:未读到(组件库页面没有状态栏)。

## 颜色

| 部位 | Figma 值 | 令牌 |
|---|---|---|
| 背景 | `#FFFFFF` | `--bg-color-container`(grey/0) |
| 标题、返回箭头、右侧图标、Back 文字 | `#141414` | `--text-color-primary`(grey/800) |
| 胶囊描边(0.5px) | `#DFE1E8` | `--component-stroke`(grey/300) |
| 搜索胶囊填充 | `#F2F4F7` | `--bg-color-component`(grey/200) |
| 搜索占位文字 | `#8F9195` | `--text-color-placeholder`(grey/500) |
| 自定义颜色示例的背景 | `#1450F5` | `--brand-color`(blue/500) |
| 自定义颜色示例的标题和图标 | `#FFFFFF` | `--text-color-white`(grey/0) |

按压、禁用状态:未读到(组件库里没有对应变体)。

## 业务稿使用情况

业务稿已知用法:

- H5 型:title=true、leftArrow=true,375×48,白底,标题 H6 18/Semibold,返回箭头 x=12 y=12,24×24。
- 小程序型:标题居中,Inter SemiBold 18/26,没有返回箭头。
- 状态栏高 42,导航栏 y=42。

核对:

- H5 型与组件库一致(尺寸 375×48、白底、H6 18/Semibold、箭头位置和尺寸)。
- 小程序型的标题字号、字重(18/26 SemiBold)与组件库一致。

## 差异

- 小程序型字体:业务稿用 Inter,组件库的 H6 18/Semibold 是 PingFang SC。
- 小程序型布局:组件库的小程序导航栏右侧有 87×32 胶囊(more + 圆形图标),业务稿没有写。业务稿“无返回箭头”对应组件库 leftArrow=false,组件库该变体仍带右侧胶囊。
- 状态栏 42 + 导航栏 48(y=42)的组合:组件库没有状态栏,未读到可对照的数值。

## 代码现状

- `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/NavBar.vue` 是项目里**唯一**的顶部标题栏。所有页面(Device、Connect、连接方式、设备详情、Profile)都通过它渲染,不再有自定义标题栏。
- 已实现:H5 型 375×48;标题 H6 18/Semibold(PingFang SC),颜色 `--text-color-primary`;白底 `--bg-color-container`;返回箭头 24×24 位于 x12 y12(Figma 导出的 chevron-left);`type=middle|left`;`right` 插槽。
- 页面顶部有渐变或背景图时传 `transparent`(这是项目内的扩展,规范里只有白底和“自定义颜色”示例)。
- 已去掉之前的 `mini` 属性:小程序型的 Inter 字体不再单独支持,标题统一用 PingFang SC 的 H6 18/Semibold。
- 未实现:`size=large`、`search`、`close`、`homeIcon`、`image`、小程序型胶囊。需要时在 `NavBar.vue` 里加属性,不要在页面里单独写。
- Connect 页用 `right` 插槽放机器人和 AI 图标(Figma 稿里这是自定义 Header,返回箭头为 22px,这里统一成规范的 24px,导航栏高度由稿里的 42 改为规范的 48,页面内容位置已补偿)。
