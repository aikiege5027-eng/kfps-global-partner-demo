---
inclusion: manual
---

# HomeIndicator 底部 Bar

用途:模拟 iOS 底部的 Home 横条,位于每个页面最底部。
来源:Figma 文件 KFPS Mobile(fileKey `UqyUiVQoewRdt3KlvOxMWZ`),组件 `iOS/Bars/Home Indicator/On Light`(节点 `296:3003`,组件 `68:463`)。

## 变体属性

| 属性 | 取值 | 说明 |
|---|---|---|
| On Light | — | 用于浅色背景;深色背景版本未读到 |

## 规格

| 项 | 数值 |
|---|---|
| 尺寸 | 宽 375,高 **34** |
| 背景 | 透明(Figma 导出的 SVG 只有横条,没有底色) |
| 横条 | 134×5,圆角 2.5,位置 x121 y20 |

## 颜色

| 部位 | Figma 值 | 令牌 |
|---|---|---|
| 横条 | `#000000`(black) | `--c-grey-900`(语义令牌里没有,用色阶) |

## 与之前实现的差异

之前 TabBar 下面自带一个 24 高、白底的横条(取自业务稿 global partner delivery),而且只出现在 Tab 页。现在改为 34 高、透明底,每个页面都有。

## 代码现状

- 组件:`/Users/meijuan.ge/Documents/KiroProjects/KFPS for Global Partner/src/components/HomeIndicator.vue`。
- 由 `src/App.vue` 统一渲染,**每个页面都有**,浮在页面最上层,不拦截点击。页面里不要再放横条。
- 高度变量 `--home-indicator-h: 34px`。Tab 页的 TabBar 底部留出这段高度并保持白底,横条落在 TabBar 的白底上;非 Tab 页横条直接压在内容上方(和 iOS 一致),内容底部已留出这段高度可以滚动看到。
- 真机(宽度 ≤ 480px)上隐藏,改用系统横条,`--home-indicator-h` 变为 `env(safe-area-inset-bottom)`。
