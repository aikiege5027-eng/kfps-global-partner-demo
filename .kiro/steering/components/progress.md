---
inclusion: manual
---

# Progress 进度条

用途(Figma 说明):用于展示任务当前的进度。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Progress 进度条”,节点 `24386:5271`,组件集 `27306:20607`(共 44 个变体)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| theme | line / plump / circle / micro / button | 页面分类名:Line 线性进度条、Plump 百分比内显、Circle 环形进度条、Micro Circle 微型环形进度条、Button 按钮进度(Micro Button 微型按钮进度是页面上的示例名,数据里只有 `button` 一种按钮主题) |
| status | active / success / warning / error | 页面上的状态名:Primary、Success、Warning、Danger。active 为进行中 |
| label | true / false | 是否显示百分比或状态图标 |
| labelText(组件属性) | 文本,默认 `80%` | 百分比文字 |
| progress<10% / progress>10%(组件属性,布尔) | 默认 `<10%` 为 false、`>10%` 为 true | 只在 plump 主题内用:进度小于 10% 时,百分比文字放在进度条外面(进度条太短放不下) |

变体组合:line、plump、circle、button 各 8 个(4 种状态 × label 开关);micro 为 8 个(4 种状态 × label 开关),共 40 个主要变体,另有若干 plump/micro 的内部子变体(总数 44)。

## 规格

### line 线性

| 项 | 数值 |
|---|---|
| 示例宽度 | 343(固定);实际使用时宽度由页面决定,铺满容器 |
| 轨道高度 | 6px(label=false 时整个组件高 6;label=true 时高度由内容撑开) |
| 圆角 | 999px(全圆角) |
| 进度条 | 同高同圆角,宽度按进度比例;示例里用内边距表示剩余(`padding: 0 64px 0 0` 对应 80%) |
| label=true 时布局 | 横向,垂直居中,间距 8px;轨道在左(铺满),右侧是固定宽 36 的文字区 |
| 百分比文字 | Body 14/Regular(14/22),颜色 `#141414`,宽 36,默认 `80%` |
| 状态图标(success / warning / error) | 替换百分比文字:20×20 图标,放在宽 36、高 22 的容器里并居中;图标 `check-circle-filled`(success)、`warning-circle-filled`(warning)、`close-circle-filled`(error) |

### plump 百分比内显

| 项 | 数值 |
|---|---|
| 示例宽度 | 343,高 20 |
| 轨道 | 圆角 999,背景 `#DFE1E8` |
| 进度条 | 圆角 999,里面右端有百分比文字:Foot 12/Semibold(12/20),白色,宽 27,贴进度条右端内侧(距右 8px) |
| 进度 < 10% | 文字放到进度条外面(x=8),颜色 `rgba(0,0,0,0.9)`,同样 Foot 12/Semibold;这个变体里进度条填充色数据里是 `#0052D9`(和其他不一致,见“不确定”) |
| 状态图标 | success / warning / error 在轨道右侧多一个状态图标(20×20),和 line 的图标相同,轨道与图标间距 8px |

### circle 环形

| 项 | 数值 |
|---|---|
| 尺寸 | 112×112 |
| 轨道(`bar`) | 圆环,颜色 `#DFE1E8` |
| 进度环(`inner`) | 同尺寸,颜色随状态(下表) |
| 百分比文字 | H5 20/Semibold(20/28),颜色 `#141414`,盒子 44×28,在圆环中心偏位置 x=34、y=42 |
| 状态图标 | success:`check`;warning:`warning`;error:`close-M`;尺寸 48×48,位置 x=32、y=32(居中),替换百分比文字 |
| label=false | 只有圆环,没有文字和图标 |

### micro 微型环形

- 尺寸 24×24。轨道 `#DFE1E8`,进度环随状态上色。
- label=true:中间放 16×16 图标(位置 x=4、y=4),active 为 `caret-right-small`,success 为 `check`,warning 为 `warning`,error 为 `close-M`。
- label=false:只有圆环。

### button 按钮进度

| 项 | 数值 |
|---|---|
| 尺寸 | 宽 343,高 48 |
| 圆角 | 6px |
| 背景 | 随状态上色(下表),整块实心 |
| 进度示意 | 一层从右向左渐隐的白色渐变:`linear-gradient(-90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 100%)`,宽度按进度,表示已完成的部分有光感;内边距 `0 64px 0 0` 对应示例进度 |
| 文字 | H7 16/Semibold(16/24),白色,居中,示例 `80%`(label=true 时显示;label=false 时没有文字) |
| 状态图标 | success / warning / error 时,居中位置放 24×24 图标(x=160、y=12):`check` / `warning` / `close-M` |

## 颜色

令牌映射(浅色):`#1450F5` = `--brand-color`;`#1ED273` = `--success-color`;`#F98600` = `--warning-color`;`#F51414` = `--error-color`;`#DFE1E8` = `--component-stroke`(也是 `--bg-color-container-active`、`--bg-color-component-hover`,这里按“分割线、轨道”用 `--component-stroke`);`#141414` = `--text-color-primary`;`#FFFFFF` = `--text-color-white`。

| status | 进度条 / 进度环 / 按钮底 | 状态图标 |
|---|---|---|
| active | `--brand-color` | line、plump:没有状态图标(显示百分比);circle、micro:显示百分比或 caret |
| success | `--success-color` | `check-circle-filled`、`check`(颜色取状态色,未单独核对) |
| warning | `--warning-color` | `warning-circle-filled`、`warning` |
| error | `--error-color` | `close-circle-filled`、`close-M` |

- 轨道(背景):`--component-stroke`(`#DFE1E8`)。
- 没有 hover、按下、禁用状态。

## 未读到或不确定

- 进度变化的动画(是否有过渡、时长):图稿没有给出。
- plump 在进度小于 10% 的变体里,进度条填充色是 `#0052D9`(TDesign 默认蓝),和其他变体的 `#1450F5` 不一致,看起来是设计稿残留,这里只记录,没有对应语义令牌,待设计师确认。
- 圆环的进度弧线粗细、圆环线宽:SVG 路径形状没有读到,数据里只有外框 112×112。
- 状态图标的颜色:图标是 SVG,填充没有逐一核对,按状态色推断。
- circle 的 label 文字在其他状态(success 等)下被图标替换,但 warning 状态的圆环示例里同时画了圆环和图标,二者的叠放关系没有细看。
- 页面分类里的 Micro Button 微型按钮进度:数据里没有对应的独立变体,可能指 button 主题在小尺寸下的用法,未读到。

## 业务稿使用情况

KFPS开发专用里有一处连接进程页(「链接中」,node `16055:74124`),用了自己的进度条,不是这个组件:宽 286、高 4,进度色 `#1450F5`,底色 `#E7E8E8`,下面 16px 处有文字 “88% 加载中…”(17px Medium,蓝色)。和规范里的 line 样式不同:高度 4(规范 6)、百分比文字在条下面(规范在右侧)、字号 17 Medium(规范 Body 14/Regular)。

## 代码现状

- `src/components/` 下没有 Progress 组件。
- UST 连接进程页 `src/views/UstConnecting.vue` 里按「链接中」稿内联实现了一条进度条(宽 286、高 4,用 `--brand-color` 和 `--component-stroke`)。
