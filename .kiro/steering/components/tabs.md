---
inclusion: manual
---

# Tabs 选项卡

用途(Figma 说明):用于内容分类后的展示切换。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Tabs 选项卡”,节点 `24386:5243`,组件集 `27382:26465`(共 144 个变体)。Tabs 容器由单个标签项(item)组合而成,标签项各有独立组件集:`item/normal-line`(`27248:19705`)、`item/normal-noline`(`27248:20142`)、`item/normal-line&icon`(`27265:20059`)、`item/normal-noline&icon`(`27289:20424`)、`item/tag`(`27291:20452`)、`item/tag-icon`(`27291:20638`)、`item/card`(`27324:20959`)、`item/card-icon`(`27375:22749`),每个组件集 16 个变体。徽标用 Badge 组件(组件集 `25181:19255`)。

## 变体属性

### Tabs 容器(组件集 `27382:26465`)

| 属性 | 取值 | 说明 |
|---|---|---|
| theme | normal / tag / card | normal 文字标签加底部下划线条;tag 胶囊标签;card 卡片标签(选中项为白色,和下方内容区相连) |
| size | small / large | small 文字 Body 14,large 文字 H7 16 |
| item | 2 / 3 / 4 / 5 / 6 | 标签数量。非等距最多 5 个,等距(isometric=true)可到 6 个 |
| icon | on / off | 标签前是否带图标 |
| bottomline | on / off | 底部是否有 0.5px 分割线。只在 normal 主题下有 on 和 off 两种取值,tag 和 card 都是 off |
| isometric | true / false | 等距:每个标签等宽铺满整行;false 为均分之外的自适应宽度(标签宽度随内容) |

页面里的分类名:Type 组件类型(Distribute Tabs 均分选项卡、Isometric Tabs 等距选项卡、Tabs with Icon 带图标、Tabs with Badge 带徽标、Tabs with Content 带内容区)、Status 组件状态(Selected、Default、Disable)、Style 组件样式(Normal、Tag、Card)、Size 尺寸(Small、Large)。

### 标签项(item)

| 属性 | 取值 | 说明 |
|---|---|---|
| selected | on / off | 选中 |
| disabled | on / off | 禁用 |
| badge | on / off | 右上角带徽标 |
| size | small / large | 同上 |
| itemText / itemtext(组件属性) | 文本,默认 `Tab` | 标签文字(不同组件集的属性名大小写不一致,按 Figma 原名) |

## 规格

### 通用

- 容器:宽 375(contextual),横向 auto layout,背景白色,高度由标签项撑开。
- 标签项:高 48,内边距左右 16(normal 主题),内容水平和垂直居中。
- 等距时标签项水平方向铺满(fill),非等距时随内容(hug)。
- 带图标时图标与文字间距 `2px`。图标尺寸:small 18×18,large 20×20(图标组件名 `app`)。

| size | 文字样式(选中) | 文字样式(未选中、禁用) | 图标 |
|---|---|---|---|
| small | Body 14/Semibold(14/22) | Body 14/Regular(14/22) | 18×18 |
| large | H7 16/Semibold(16/24) | H7 16/Regular(16/24) | 20×20 |

### normal 主题

- 选中项下方有一条下划线 `track`:宽 16、高 3、圆角 999,贴在标签项底部(y=45,标签项高 48),水平居中于标签项(例如标签项宽 75 时 x=30)。
- bottomline=on 时,容器底边有 0.5px 分割线。

### tag 主题

- 标签项外层为纵向布局,内边距 `8px 4px`,高 48。
- 里面是胶囊 `item-capsule`:高 32,内边距 `3px 16px`,圆角 999。
- 选中:胶囊底 `#F3F6FE`,文字 Body 14/Semibold,`#1450F5`。未选中:胶囊底 `#F2F4F7`,文字 Body 14/Regular,`#141414`。
- 容器背景白色。

### card 主题

- 容器背景 `#F2F4F7`。标签项高 48,内边距左右 16,纵向居中。
- 选中项背景白色,文字 Body 14/Semibold,`#1450F5`,圆角 `0 9px 0 0`;左右下角各有一个 9×9 的白色“反向圆角”图形(`union`,x=-9 和 x=项宽),让选中项和下方的白色内容区连成一体。
- 未选中:无填充(显示容器底色 `#F2F4F7`),文字 Body 14/Regular,`#141414`。数据里选中项右侧相邻的未选中项,圆角为 `0 0 0 9px`。

### 徽标(badge=on)

- 红点:8×8,圆形,`#F51414`(Badge 组件 `size=medium, shape=circle, dot=true`),绝对定位在文字右上角,相对文字锚点约 x=-4、y=-16(small 的部分变体为 -15)。
- 页面示例里也有带数字的徽标(例如 `8`,Foot 10/Semibold,白字)。数字徽标的位置和尺寸未整理(未读到)。

## 颜色

令牌映射(浅色):`#1450F5` = `--brand-color`(文字链接场景为 `--text-color-brand`);`#141414` = `--text-color-primary`;`#ABADB2` = `--text-color-disabled`;`#F3F6FE` = `--brand-color-light`;`#F2F4F7` = `--bg-color-component`;`#DFE1E8` = `--component-stroke`;`#FFFFFF` = `--bg-color-container`;`#F51414` = `--error-color`。

| 部位 | 默认 / 选中 | 未选中 | 禁用 |
|---|---|---|---|
| 文字 | 选中 `--brand-color` | `--text-color-primary` | `--text-color-disabled`(选中禁用和未选中禁用都是这个) |
| 下划线 track(normal) | 选中 `--brand-color` | 无 | 选中禁用时 `--text-color-disabled` |
| 容器背景 | normal、tag 为 `--bg-color-container`;card 为 `--bg-color-component` | | |
| 容器底边线 | `--component-stroke`,0.5px | | |
| tag 胶囊底 | 选中 `--brand-color-light`;未选中 `--bg-color-component` | | |
| card 选中项底 | `--bg-color-container` | | |

- 数据里没有 hover 和按下状态,只有 selected / disabled / badge。
- 令牌映射不确定的地方:`#1450F5` 同时对应 `--brand-color` 和 `--text-color-brand`、`--text-color-link`,上面按“品牌色”写 `--brand-color`;`#F2F4F7` 同时对应 `--bg-color-component` 和 `--bg-color-component-disabled`,按用途选了前者。

## 未读到或不确定

- tag、card 主题的 large 尺寸:数据里标签项结构与 small 相同,文字样式预计为 H7 16(推断,没有逐一核对)。
- tag、card 主题的禁用态颜色:没有单独核对。
- Tabs with Content 带内容区的内容区样式:只看到示例文字 `Content Area`(Body 14/Regular),未整理。
- 数据里 tag 主题的容器也带 0.5px 底边线,但变体名是 bottomline=off,两处不一致,按数据照写,待设计师确认。
- 滑动、溢出时的横向滚动、选中切换的动画:图稿没有给出。

## 业务稿使用情况

业务稿(global partner delivery)和代码里目前没有 Tabs。UST 原 App 的 Diagnosis / History 切换是灰底胶囊加蓝色选中块,外观上更接近 tag 主题,能否直接用 tag 主题还没有确认。

## 代码现状

- `src/components/` 下没有 Tabs 组件(只有 Icon、NavBar、StatusBar、TabBar、Tag、Cell、Avatar、Switch、ActionSheet、HomeIndicator)。
- 底部 `TabBar.vue` 是另一个组件(底部导航),不是这个 Tabs。
