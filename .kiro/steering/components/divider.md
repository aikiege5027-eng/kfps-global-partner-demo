---
inclusion: manual
---

# Divider 分割线

用途(Figma 说明):用于分割、组织、细化有一定逻辑的组织元素内容和页面结构。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Divider 分割线”,节点 `24385:5233`,组件集 `26625:6299`(共 10 个变体,其中 6 个带文字(实线、虚线各 3 个))。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| dashed | true / false | 虚线(笔画虚线 `2,2`)或实线 |
| align | none / left / center / right | none 为纯线;left、center、right 为带文字的分割线,文字所在位置 |
| layout | horizontal / vertical | 水平或垂直。vertical 只出现在 `align=none, content=false` |
| content | true / false | 是否带文字 |

页面上的分类名:基础分割线(水平 + 垂直,各有 Default 与 Dashed)、带文字水平分割线。

## 规格

| 变体 | 尺寸 | 说明 |
|---|---|---|
| 水平纯线(align=none, layout=horizontal) | 组件内 34×0,页面里的实例铺满(宽度 fill,高度固定 1,线本身 0.5px) | |
| 垂直纯线(layout=vertical) | 0×40 | 页面示例里竖线是 1×14,夹在文字之间,文字间距 `16px` |
| 带文字(content=true) | 375×20 | 横向 auto layout,水平和垂直居中,间距 `8px`;左右各一条线(一条 16×1,另一条铺满),文字居中位置按 align 变化 |

- 线宽(描边):`0.5px`。
- 虚线:`2,2`。
- 文字样式:Foot 12/Regular(PingFang SC 400,12/20,居中),文字内容示例为 “TDesign”。
- 页面示例里垂直分割线两侧文字用 Body 14/Regular;这是示例文字的样式,不是组件的一部分。
- 圆角、内边距:未读到(纯线组件没有)。

## 颜色

| 部位 | HEX | 令牌 |
|---|---|---|
| 线(实线与虚线) | `#DFE1E8` | `--component-stroke`(语义令牌说明为“分割线”;同值还有 `--bg-color-container-active`) |
| 文字(带文字的分割线) | `#8F9195` | `--text-color-placeholder` |

没有 hover、按下、禁用状态。

## 业务稿使用情况

Divider 用作 Cell 内 0.5px 底边线,颜色 `#DFE1E8`,即 `--component-stroke`。业务稿没有用到带文字、垂直或虚线的分割线。

## 差异

线宽和颜色与组件库一致(0.5px、`#DFE1E8`)。业务稿是用 Cell 自带的 `border-bottom` 画的,不是引用 Divider 组件,属于实现方式不同,不是数值差异。

## 代码现状

- `src/` 里没有 Divider 组件。
- Cell 底边线:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/views/Profile.vue` 第 34 行 `.cell { ... border-bottom: 0.5px solid var(--border); ... }`。`--border`(`#dfe1e8`)是 `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/styles/tokens.css` 里的旧命名,值与 `--component-stroke` 相同。
- TabBar 的上边线用的是语义令牌:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/TabBar.vue` 第 36 行 `border-top: 0.5px solid var(--component-stroke)`。
- 项目里没有其他 Divider 相关实现(搜索 divider、border-bottom、border-top 的结果仅以上三处)。
