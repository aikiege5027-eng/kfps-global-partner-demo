---
inclusion: manual
---

# Search 搜索框

用途(Figma 说明):用于用户输入搜索信息,并进行页面内容搜索。
来源:Figma 文件 China Design system for mobile(`EwHKttY9aJIOS7TM3RqGoW`),页面“Search 搜索框”,节点 `24386:5253`;组件集 `Search 搜索框` 为 `27771:31896`(共 64 个变体)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| shape | square / round | 内层输入区圆角:square 6,round 999 |
| left-icon | true / false | 是否带左侧搜索图标(search,24×24) |
| center | true / false | 内容居中(图标和文字居中)/ 靠左 |
| action | true / false | 右侧是否有操作文字 `cancel`(同一行,外层横排) |
| fill | true / false | 是否已有输入内容:true 时显示输入文字 `Text`(searchText)和光标 `\|`,并带清除图标 close-circle-filled(此项为按数据结构的判断,Figma 数据里没有属性说明) |
| disabled | true / false | 禁用 |

文本属性:`placeholderText` 默认 `Placeholder`,`searchText` 默认 `Text`。
组合并不齐全:共 64 个变体,不是 2^6 个组合,具体以 Figma 为准。

## 规格

| 项 | 数值 |
|---|---|
| 外层尺寸 | 375×56,固定 |
| 外层内边距 | 8px 16px |
| 外层背景 | `#FFFFFF` |
| 外层排布 | action=false:纵向,拉伸,间距 10;action=true:横排,垂直居中,与 cancel 间距 16 |
| 内层输入区 | 横排,垂直居中,高度 fill(即 56−8−8=40,按布局推算),宽度 fill |
| 内层内边距 | 0 12;fill=true 时为 0 0 0 12(右侧由清除图标自带 8 的内边距) |
| 内层间距 | 4 |
| 内层圆角 | shape=square:6;shape=round:999 |
| 内层填充 | `#F2F4F7` |
| 搜索图标 | search,24×24(left-icon=true);shape=square 且 center=true 的一个变体里图标绝对定位在 x=12,y=8 |
| 占位文字 | H7 16/Regular(16/24),颜色 `#8F9195`;disabled 时 `#ABADB2` |
| 输入文字(fill=true) | H7 16/Regular,`#141414`;disabled 时 `#ABADB2` |
| 光标 `\|` | H7 16/Regular,`#1450F5` |
| 清除图标 | close-circle-filled,24×24,不透明度 0.9,外包内边距 8 |
| cancel 文字 | H7 16/Regular,`#1450F5`;disabled 时 `#A1B9FB` |
| center=true | 内容水平居中,间距 4 |

## 颜色

| 部位 | Figma 值 | 令牌 |
|---|---|---|
| 外层背景 | `#FFFFFF` | `--bg-color-container`(grey/0) |
| 内层填充 | `#F2F4F7` | `--bg-color-component`(grey/200) |
| 占位文字 | `#8F9195` | `--text-color-placeholder`(grey/500) |
| 输入文字 | `#141414` | `--text-color-primary`(grey/800) |
| 禁用文字(占位、输入) | `#ABADB2` | `--text-color-disabled`(grey/450) |
| 光标、cancel 文字 | `#1450F5` | `--brand-color`(文字场景也可用 `--text-color-brand`) |
| 禁用 cancel 文字 | `#A1B9FB` | `--brand-color-disabled`(blue/200) |

按下状态:未读到(组件库里没有)。

## 业务稿使用情况

业务稿已知用法:375×56,padding 8px 16px,内层白色胶囊,高 40,圆角 999,左右 12,间距 4,图标 24,占位文字 H7 16/Regular `#8F9195`。

核对一致的部分:外层 375×56、padding 8px 16px、内层高 40(推算)、圆角 999(shape=round)、内边距左右 12、间距 4、图标 24、占位文字样式与颜色。

## 差异

- 内层颜色:组件库内层填充 `#F2F4F7`(`--bg-color-component`),业务稿写“白色胶囊”(代码里是 `--bg-color-container`)。外层背景组件库是 `#FFFFFF`。若业务稿的页面底是 `#F5F7FA`,白色内层是业务稿自己的选择,与组件库不同,需设计师确认。
- 业务稿没有写 cancel、清除图标、disabled。

## 代码现状

- `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/views/DeviceList.vue`:搜索框没有独立组件,写在页面里(`.search`)。外层高 56、padding 8px 16px;`label` 高 40,横排居中,间距 4,padding 0 12,背景 `var(--bg-color-container)`,圆角 `var(--radius-pill)`;图标 `search.svg` 24×24;`input` 字号 16,行高 24,颜色 `var(--text-color-primary)`,占位颜色 `var(--text-color-placeholder)`,占位文案 `Search devices`。
- 没有实现:cancel、清除图标、disabled、center、square 形状。
- `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/.kiro/steering/design-system.md` 第 226 行记录:Search 在 `src/views/DeviceList.vue` 内,高 40px,胶囊形,白底。
- 导航栏内的搜索(NavBar search=true,高 32、填充 `#F2F4F7`、Body 14/Regular 占位)见 `navbar.md`。
