---
name: 后厨之艺 · pstack 交互式读本
description: 温暖精密的 Agent 工程后厨实验室（借鉴感知之书，融合 @poteto 烤红薯暖色语汇）
colors:
  primary: "oklch(.50 .145 40)"
  primary-hover: "oklch(.44 .145 38)"
  gold: "oklch(.72 .145 78)"
  bg: "oklch(.986 .008 82)"
  panel: "oklch(.962 .014 78)"
  panel-warm: "oklch(.956 .024 75)"
  ink: "oklch(.24 .022 52)"
  muted: "oklch(.48 .024 58)"
  line: "oklch(.885 .018 76)"
  nav-active: "oklch(.924 .036 70)"
  success: "oklch(.42 .105 155)"
  warn: "oklch(.54 .13 66)"
  error: "oklch(.48 .155 26)"
typography:
  display:
    fontFamily: "'Songti SC', 'STSong', 'Noto Serif CJK SC', serif"
    fontSize: "clamp(40px, 4.4vw, 62px)"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-.025em"
  headline:
    fontFamily: "'Songti SC', 'STSong', 'Noto Serif CJK SC', serif"
    fontSize: "38px"
    fontWeight: 700
    lineHeight: 1.38
    letterSpacing: "-.02em"
  title:
    fontFamily: "'Songti SC', 'STSong', 'Noto Serif CJK SC', serif"
    fontSize: "24px"
    lineHeight: 1.55
  body:
    fontFamily: "Manrope, 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "15px"
    lineHeight: 1.95
  code:
    fontFamily: "'SFMono-Regular', ui-monospace, Consolas, monospace"
    fontSize: ".83em"
---

# Design System: 后厨之艺 · pstack 交互式读本

## Creative North Star
**"温暖精密的工程后厨实验室"** —— 延续《感知之书》克制、安静、长时间阅读无压迫感的浅色版式骨架，将冷调实验蓝转化为源自 `@poteto` 烤红薯（roasted sweet potato）与米其林后厨（Michelin Kitchen）的**暖羊皮纸底色 + 焦糖红薯陶土主色 + 蒸腾金黄点缀**。

## Color Tokens (OKLCH)
- **羊皮暖白 (`--bg`)**：`oklch(.986 .008 82)`，主阅读画布，温润护眼。
- **燕麦浅暖 (`--panel`)**：`oklch(.962 .014 78)`，常驻左侧目录、元信息条与原文抽屉外壳。
- **烤薯奶油 (`--panel-warm`)**：`oklch(.956 .024 75)`，交互推演室、30 秒行动卡与回忆检视区外框。
- **焦糖陶土 (`--primary`)**：`oklch(.50 .145 40)`，主要操作按钮、当前激活项、重点高亮与路径连线（对比度 ≥ 4.8:1）。
- **蒸腾麦金 (`--gold`)**：`oklch(.72 .145 78)`，实验锚点、阶段标记与作者印记。
- **意式深咖墨 (`--ink`) & 暖棕灰 (`--muted`)**：正文与注释层级。
- **语义三色**：验证通过绿 (`--success`)、漂移警示琥珀 (`--warn`)、反例/Slop 砖红 (`--error`)——任何状态均同时配备文字标签与图形符号。

## Layout & Key Upgrades Over `ui-motion-book`
1. **双深度阅读切换**：每章内置「精读 / 速览」切换；顶部默认展开 **30 秒行动卡**（适用场景、3 条硬规则、一键复制提示词、关联 Skill 徽章）。
2. **多文件标签页原文抽屉**：宽屏（`> 1120px`）右侧固定展示本章关联的多个固定快照文件（如 `poteto-mode/SKILL.md`、`worker.md`、`playbooks/*.md`），保留原始行号、按滚动段落动态高亮，支持暂停跟随与 Tab 切换；窄屏通过原生 `<dialog>` 模态（支持 `closedby="any"` 轻关闭与 `overflow: clip` 防穿透滚动）展开。
3. **侧栏始终可见 `/skill` 标识** + **`Cmd+K` 五维全景图谱**（任务场景 / 59 Skill / 22 Playbook / 24 Principle / 6 心智模型）。
4. **内联术语弹层**：全书首现术语（如 `Meat Proxy`、`Trust Ladder`、`Feature Map`、`TLA+`、`git patch-id`）直接支持点击/键盘展开释义，不打断阅读流。
5. **Kubai Icons 专属图标语言**：采用源自 `https://icons.kubai.design/` 的统一线性图标与烤薯/后厨徽记。
