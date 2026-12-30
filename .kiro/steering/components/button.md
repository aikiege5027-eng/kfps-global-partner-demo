---
inclusion: manual
---

# Button 按钮

用途(Figma 说明):按钮用于开启一个闭环的操作任务,如“删除”对象、“购买”商品等。

来源:Figma 文件 China Design system for mobile(fileKey `EwHKttY9aJIOS7TM3RqGoW`),页面“Button 按钮”,节点 `24317:5233`,组件集 `26511:4342`(共 2160 个变体)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| variant | base / outline / dashed / text / ghost | base 实心填充;outline 实线描边;dashed 虚线描边(`4,2`);text 无边框;ghost 透明底加描边(用于深色或图片背景) |
| theme | primary / light / default / danger | primary 品牌蓝;light 浅蓝(只出现在 base、outline、dashed);default 灰/黑;danger 红 |
| size | large / medium / small / extraSmall | 见“规格” |
| shape | rectangle / round / square / circle | rectangle 圆角矩形;round 胶囊;square、circle 仅用于只有图标的按钮 |
| prefixIcon | true / false | 文字前图标 |
| suffixIcon | true / false | 文字后图标 |
| singleIcon | true / false | 只有图标(与 square、circle 配合) |
| press | true / false | 按下态 |
| disabled | true / false | 禁用态 |
| text(组件属性) | 文本,默认 `Button` | 按钮文字 |

说明:并非所有组合都存在(例如 ghost 没有 light 主题;ghost 的 disabled 只在 primary、default、danger 下出现)。

## 规格

| size | 高度 | 内边距(上下 左右) | 文字样式 | 图标尺寸 | 仅图标按钮(square / circle) |
|---|---|---|---|---|---|
| large | 48(`12px×2 + 行高 24`;带图标的变体数据里显式为 48) | `12px 20px` | H7 16/Semibold(PingFang SC 600,16/24) | 22×22 | 48×48,图标 24×24 |
| medium | 40(`8px×2 + 行高 24`,按数据推算) | `8px 16px` | H7 16/Semibold | 20×20 | 40×40,图标 20×20 |
| small | 32(`5px×2 + 行高 22`,按数据推算,以及 square 32×32) | `5px 12px` | Body 14/Medium(PingFang SC 500,14/22) | 18×18 | 32×32,图标 18×18 |
| extraSmall | 28(数据里固定 28) | `3px 8px` | Body 14/Medium | 18×18 | 28×28,图标 18×18 |

通用:
- 布局为横向 auto layout,内容居中,图标与文字间距 `4px`。
- 圆角:rectangle 和 square `6px`;round 和 circle `128px`。
- 边框:outline、dashed、ghost 为 `1px`;dashed 的虚线为 `4,2`。base、text 无边框。
- 宽度:数据里为 hug(随内容)。是否整行铺满,图稿里未读到按钮级别的规则。
- 数据里的个别写法:medium 与 small 的 rectangle 且只有后缀图标时,内边距为 `8px 8px 8px 16px`(medium)、`5px 8px 5px 12px`(small),间距 `8px`,其余组合为 `4px`。

## 颜色

以下为 medium rectangle 无图标的各变体,各 size 与 shape 的颜色在抽查的数据里相同。“填充”为 `—` 表示没有填充(ghost 透明)。

令牌映射(浅色):`#1450F5` = `--brand-color`;`#1444C8` = `--brand-color-active`;`#A1B9FB` = `--brand-color-disabled`(同值也是 `--brand-color-light-active`);`#F3F6FE` = `--brand-color-light`;`#F51414` = `--error-color`;`#C41010` = `--error-color-active`;`#FBA1A1` = `--error-color-disabled`;`#F2F4F7` = `--bg-color-component`;`#DFE1E8` = `--bg-color-container-active`(同值也是 `--component-stroke`);`#C8CAD0` = `--component-border`;`#8F9195` = `--bg-color-component-active`(作为文字色时是 `--text-color-placeholder`);`#141414` = `--text-color-primary`;`#ABADB2` = `--text-color-disabled`;`#676A72` = `--text-color-secondary`;`#FFFFFF` = `--text-color-white`(作为底色时是 `--bg-color-container`)。

### base

| theme | 默认 填充 / 文字 | 按下 填充 / 文字 | 禁用 填充 / 文字 |
|---|---|---|---|
| primary | `--brand-color` / `--text-color-white` | `--brand-color-active` / `--text-color-white` | `--brand-color-disabled` / `--text-color-white` |
| light | `--brand-color-light` / `--brand-color` | `--brand-color-light-active` / `--brand-color-active` | `--brand-color-light-disabled` / `--brand-color-disabled` |
| default | `--bg-color-component` / `--text-color-primary` | `--bg-color-component-active` / `--text-color-primary` | `--bg-color-component-disabled` / `--text-color-disabled` |
| danger | `--error-color` / `--text-color-white` | `--error-color-active` / `--text-color-white` | `--error-color-disabled` / `--text-color-white` |

### outline(边框 1px 实线)与 dashed(边框 1px,`4,2` 虚线)

两者颜色相同。

| theme | 默认 填充 / 边框 / 文字 | 按下 填充 / 边框 / 文字 | 禁用 填充 / 边框 / 文字 |
|---|---|---|---|
| primary | `--bg-color-container` / `--brand-color` / `--brand-color` | `--bg-color-container-active` / `--brand-color-active` / `--brand-color-active` | `--bg-color-container` / `--brand-color-disabled` / `--brand-color-disabled` |
| light | `--brand-color-light` / `--brand-color` / `--brand-color` | `--brand-color-light-active` / `--brand-color-active` / `--brand-color-active` | `--brand-color-light` / `--brand-color-disabled` / `--brand-color-disabled` |
| default | `--bg-color-container` / `--component-border` / `--text-color-primary` | `--bg-color-container-active` / `--component-border` / `--text-color-primary` | `--bg-color-component-disabled` / `--component-border` / `--text-color-disabled` |
| danger | `--bg-color-container` / `--error-color` / `--error-color` | `--bg-color-container-active` / `--error-color-active` / `--error-color-active` | `--bg-color-container` / `--error-color-disabled` / `--error-color-disabled` |

### text(无边框)

| theme | 默认 填充 / 文字 | 按下 填充 / 文字 | 禁用 填充 / 文字 |
|---|---|---|---|
| primary | `--bg-color-container` / `--brand-color` | `--bg-color-container-active` / `--brand-color-active` | `--bg-color-container` / `--brand-color-disabled` |
| default | `--bg-color-container` / `--text-color-primary` | `--bg-color-container-active` / `--text-color-primary` | `--bg-color-container` / `--text-color-disabled` |
| danger | `--bg-color-container` / `--error-color` | `--bg-color-container-active` / `--error-color-active` | `--bg-color-container` / `--error-color-disabled` |

(text 变体没有 light 主题。)

### ghost(无填充,边框 1px 实线)

| theme | 默认 边框 / 文字 | 按下 边框 / 文字 | 禁用 边框 / 文字 |
|---|---|---|---|
| primary | `--brand-color` / `--brand-color` | `--brand-color-active` / `--brand-color-active` | `--text-color-secondary` / `--text-color-secondary` |
| default | `--text-color-white` / `--text-color-white` | `--bg-color-component-active`(`#8F9195`)/ 同色 | `--text-color-secondary` / `--text-color-secondary` |
| danger | `--error-color` / `--error-color` | `--error-color-active` / `--error-color-active` | `--text-color-secondary` / `--text-color-secondary` |

不确定的映射:
- `#DFE1E8` 同时对应 `--bg-color-container-active`、`--bg-color-component-hover`、`--component-stroke`、`--bg-color-secondarycontainer-hover`,按下态填充我选了 `--bg-color-container-active`,设计稿没有标令牌名。
- `#8F9195` 同时对应 `--bg-color-component-active` 和 `--text-color-placeholder`;ghost default 按下态的边框和文字用它,令牌选择是推测。
- 白色填充同时可对应 `--bg-color-container` 或 `--text-color-white`,这里按用途区分。
- hover 态:Figma 没有 hover 变体,令牌里的 `*-hover` 在此不使用。

## 业务稿使用情况

业务稿目前只有一处:个人中心的 Log Out 按钮。

| 项目 | 业务稿 |
|---|---|
| variant / size / theme / shape | outline / large / danger / rectangle |
| 宽 × 高 | 343 × 40 |
| 内边距 | `8px 24px` |
| 圆角 | `4px` |
| 边框与文字 | `#F51414`(= `--error-color`) |
| 背景 | 白色 |

## 差异

业务稿的 Log Out 与组件库 outline / danger / large 不一致:

| 项目 | 业务稿 | 组件库 large(outline、danger) |
|---|---|---|
| 高度 | 40 | 48 |
| 内边距 | `8px 24px` | `12px 20px` |
| 圆角 | `4px` | `6px` |
| 文字样式 | 代码里 16px(字重未写) | H7 16/Semibold |
| 颜色 | `#F51414` 边框与文字,白底 | 一致 |
| 宽度 | 343,整行 | hug,整行规则图稿未读到 |

业务稿的 40 高对应组件库的 medium(40 高,`8px 16px`,圆角 `6px`),但业务稿标成了 large。需要设计师确认:业务稿应按 medium(40 高)还是 large(48 高)。

## 代码现状

- `src/` 里没有 Button 组件(`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/` 只有 Icon、NavBar、StatusBar、TabBar、Tag)。
- Logout 按钮是原生 `<button class="logout">`,位于 `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/views/Profile.vue`(模板第 28 行,样式第 40 行):`width: calc(100% - 32px); height: 40px; margin: 16px; border: 1px solid var(--color-danger); border-radius: var(--radius-sm); background: var(--bg-card); color: var(--color-danger); font-size: 16px;`。
- 用到的变量 `--color-danger`(`#f51414`)、`--bg-card`、`--radius-sm`(`4px`)定义在 `/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/styles/tokens.css`,是旧命名,不是语义令牌(`--error-color`、`--bg-color-container`)。
- Refresh 按钮(`src/views/DeviceDetail.vue`)也是原生 `<button class="link">`,见 link.md。
