---
inclusion: manual
---

# TabBar 底部标签栏

用途(Figma 说明):用于在不同功能模块之间进行快速切换,位于页面底部。
来源:Figma 文件 China Design system for mobile(`EwHKttY9aJIOS7TM3RqGoW`),页面“TabBar 底部标签栏”,节点 `24386:5242`;组件集 `TabBar 底部标签栏` 为 `26951:13397`(共 128 个变体)。

## 变体属性

TabBar 组件集的属性:

| 属性 | 取值 | 说明 |
|---|---|---|
| item | 2 / 3 / 4 / 5 | 标签项个数 |
| layout | horizontal / vertical | 项内排布。horizontal:图标在上、文字在下的单列项;vertical:图标与文字横排(见规格) |
| theme | tag / normal | tag:选中项有 `#F3F6FE` 底;normal:选中项无底,只变色 |
| split | true / false | 项之间是否有分割线(Divider 分割线,宽 0 的竖线) |
| shape | normal / round | normal:通栏,上边框;round:悬浮胶囊,圆角 999,带阴影 |
| icon | true / false | 是否带图标 |
| content | true / false | 是否带文字 |

项的组件集(每个有 `checked`、`badge`、`sub-tab` 三个布尔属性,文本属性 `text` 默认 `Item`/`Label`、`sub-tab-text` 默认 `Sub`):`item/tabBar-tag-horizontal/content`、`.../content&icon`、`.../icon`、`item/tabBar-normal-horizontal/content`、`.../content&icon`、`.../icon`、`item/tabBar-tag-vertical/content&icon`、`item/tabBar-normal-vertical/content&icon`。徽标组件 `Badge 徽标`:size=medium,shape=circle,dot=true/false。

页面还展示了:纯文本、图标加文本、纯图标、带徽标、双层级文本(展开项弹层)、带分割线几种类型。

## 规格

容器:

| 项 | normal 通栏 | round 悬浮 |
|---|---|---|
| 宽 | 375(固定) | 343(固定) |
| 高 | hug(随内容),数据里没有固定高度值 | hug |
| 布局 | 横排,居中,内边距 8,项间距 8 | 同左 |
| 背景 | `#FFFFFF` | `#FFFFFF` |
| 边框 | 仅上边 0.5px,`#DFE1E8` | 无;阴影 `0px 8px 20px 0px rgba(0,0,0,0.1)`(Light/Shadow/3) |
| 圆角 | 无 | 999 |

各项等分:项在容器里横向 fill(`sizing.horizontal: fill`)。

单项(tag 主题,layout=horizontal,图标加文本 content&icon):

| 状态 | 内边距 | 排布 | 背景 | 圆角 | 图标 | 文字 |
|---|---|---|---|---|---|---|
| 选中 | 2px 16px | 纵向,居中,无间距 | `#F3F6FE` | 999 | 20×20 | Foot 10/Semibold(10/16),`#1450F5` |
| 未选中 | 2px 16px | 同上 | 无 | 24 | 20×20 | 10/Regular(10/16),`#141414` |

其他单项(数值来自同一页面的元素):

| 单项类型 | 内边距 | 背景/圆角 | 图标 | 文字 |
|---|---|---|---|---|
| tag 纯文本 content | 8px 16px(横排) | 选中 `#F3F6FE`、999;未选中无底、999 | 无 | 选中 H7 16/Semibold `#1450F5`;未选中 H7 16/Regular `#141414` |
| tag 纯图标 icon | 8px(纵向) | 选中 `#F3F6FE`、24;未选中无底、24 | 24×24 | 无 |
| tag layout=vertical content&icon | 8px 16px,间距 4(横排) | 选中 `#F3F6FE`、999;未选中无底、24 | 20×20 | 选中 H7 16/Semibold `#1450F5`;未选中 H7 16/Regular `#141414` |
| normal 图标加文本 content&icon | 2px 16px | 无底 | 20×20 | 选中 Foot 10/Semibold `#1450F5`;未选中 10/Regular `#141414` |
| normal 纯文本 content | 8px 16px | 无底 | 无 | 选中 H7 16/Semibold `#1450F5`;未选中 H7 16/Regular `#141414` |
| normal 纯图标 icon | 8px | 无底 | 24×24 | 无 |

徽标 Badge:红点 8×8,圆角 999,填充 `#F51414`,位置相对项(例如 x=5,y=-2 或 x=-4,y=-16 或 x=6,y=-4,随项类型不同);带数字的徽标里文字 Foot 10/Semibold,白色 `#FFFFFF`。sub-tab=true 的项多一行 `Sub` 文字(tag 图标项为 Foot 10/Semibold `#1450F5`/10/Regular `#141414`,纯文本项为 H7 16/Semibold `#1450F5`/H7 16/Regular `#141414`),具体位置未逐项读取。

Home 横条(24px):未读到(组件库里没有)。
按组件库布局推算,通栏 TabBar 的高度 = 内边距 8+8 加项高。content&icon 项高 = 2+20+16+2 = 40,合计 56。这是推算值,数据里没有直接给高度,与业务稿 64 的关系需设计师确认。

## 颜色

| 部位 | Figma 值 | 令牌 |
|---|---|---|
| 容器背景 | `#FFFFFF` | `--bg-color-container`(grey/0) |
| 容器上边框 | `#DFE1E8` | `--component-stroke`(grey/300) |
| 选中项背景 | `#F3F6FE` | `--brand-color-light`(blue/50) |
| 选中项图标、文字 | `#1450F5` | `--brand-color`(文字也可用 `--text-color-brand`) |
| 未选中项文字 | `#141414` | `--text-color-primary`(grey/800) |
| 未选中项图标颜色 | 未读到(图标是 SVG,填充没有在数据里) | 未读到 |
| 徽标红点 | `#F51414` | `--error-color`(red-UI/500) |
| 徽标数字 | `#FFFFFF` | `--text-color-white`(grey/0) |
| round 阴影 | `rgba(0,0,0,0.1)` | 语义令牌里没有(设计规范里 Shadows 尚未提取) |

按下、禁用状态:未读到(组件库里没有对应变体)。

## 业务稿使用情况

业务稿已知用法:375×64,白底,上边框 0.5px `#DFE1E8`,padding 8,gap 8,三项等分;选中项胶囊底 `#F3F6FE`,图标 20,文字 Foot 10/Semibold `#1450F5`;未选中 10/Regular `#141414`;下面还有 24px 高的 Home 横条。

核对一致的部分:宽 375、白底、上边框 0.5px `#DFE1E8`、padding 8、gap 8、选中胶囊底 `#F3F6FE`、图标 20、文字样式与颜色、三项等分(项为 fill)。

## 差异

- 高度:业务稿 64。组件库容器高度是 hug,没有 64 这个数;按布局推算为 56(见规格)。
- Home 横条 24px:组件库里没有,属于业务稿或系统层的额外内容。
- 选中胶囊圆角:组件库选中项 999,未选中项 24(无底);业务稿未写未选中圆角。

## 代码现状

- `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/TabBar.vue`:3 个固定标签(Device、Connect、Profile),`.items` 高 `var(--tabbar-h)`(`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/styles/tokens.css` 里是 64px),内边距 8,间距 8,上边框 0.5px `var(--component-stroke)`;每项 `flex: 1`,内边距 2px 16px,图标 20×20,文字 10/16,选中用 `--brand-color-light` 底、`--brand-color` 字、字重 600、圆角 `--radius-pill`,未选中圆角 24;底部 `home-indicator.svg` 高 24,宽度 100%,窄屏(max-width 480px)隐藏。
- 使用处:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/App.vue` 第 35 行。
- 没有实现:item 数量可配置、layout=vertical、theme=normal、split、shape=round、纯文本/纯图标、徽标、sub-tab。
- `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/.kiro/steering/design-system.md` 第 224 行记录:TabBar 高 64px,选中态 blue/50 底、blue/500 字。

## 更新(底部 Bar)

TabBar 不再自带 24 高的 Home 横条。底部横条改由 `HomeIndicator` 组件统一提供(34 高,见 `components/homeindicator.md`);TabBar 底部留出 `--home-indicator-h` 并保持白底。

## 更新(高度按组件库)

代码已按组件库修改:容器不再写死 64,高度随内容撑开(内边距 8 + 项高 40 + 内边距 8 = 56)。`--tabbar-h` 改为 56,只用来计算页面底部留白。
