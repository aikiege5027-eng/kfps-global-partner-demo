---
inclusion: manual
---

# StatusBar 顶部状态栏

用途:模拟 iOS 系统状态栏(时间、信号、Wi-Fi、电池),位于每个页面最顶部、导航栏上方。
来源:Figma 文件 KFPS Mobile(fileKey `UqyUiVQoewRdt3KlvOxMWZ`),Header 组件(`296:2962`)里的子图层 `Status Bar / iPhone X (or newer)`(`I296:2962;1:374`,组件变体 `Dark Mode=False, Type=Mic Active`)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| Dark Mode | False | 浅色背景用,文字和图标为深色。深色变体未读到 |
| Type | Mic Active | 当前使用的变体;其他 Type 未读到 |

## 规格

| 项 | 数值 |
|---|---|
| 尺寸 | 宽 375,高 **44** |
| 背景 | 透明(底色由下方的页面或导航栏决定) |
| 时间组 | x21 y12,54×21;文字 `9:41` 在组内 x7 y1(40×20) |
| 时间文字 | SF Pro Text Semibold,15/20,字间距 -0.0333em,居中 |
| 右侧图标(信号、Wi-Fi、电池) | x293.67 y17.33,66.66×11.34,Figma 导出的 SVG |

## 颜色

| 部位 | Figma 值 | 令牌 |
|---|---|---|
| 时间文字 | `#11161A`(Black) | 语义令牌里没有,用 `--kfps-gray-1` |
| 右侧图标 | 深色,随 SVG 导出 | — |

## 在 Header 里的位置

KFPS Mobile 的 Header(`296:2962`)是 375×84 白底:状态栏 0–44,其下 40 为标题区(返回箭头 22×22 在 x12 y50,标题 H4-17-Bold `#11161A` 在 y50)。本项目的标题区统一用 NavBar(48 高),见 `components/navbar.md`;这里只采用 Header 里的状态栏。

## 代码现状

- 组件:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/StatusBar.vue`,图标 `src/assets/icons/status-right.svg`(本次从 KFPS Mobile 重新导出)。
- 由 `src/App.vue` 统一渲染,**每个页面都有**,页面里不要再放状态栏。
- 高度变量 `--status-h: 44px`(`src/styles/tokens.css`);页面内容区 `.view` 已留出这段高度,白底 NavBar 会把白色延伸到状态栏后面。
- 真机(宽度 ≤ 480px)上隐藏,改用系统状态栏,`--status-h` 变为 `env(safe-area-inset-top)`。
