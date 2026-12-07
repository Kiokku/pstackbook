# 后厨之艺 · pstack 交互式读本

在线阅读：[https://kiokku.github.io/pstackbook/](https://kiokku.github.io/pstackbook/)

一本面向工程师的中文交互电子书，结合 Lauren Tan（`@poteto`）的公开长文、访谈与 `cursor/plugins/pstack` 固定源码快照（`v0.15.51` · commit `aa9d1dfe`），拆解 `pstack` 的工作流与工程思路。独立中文整理与注解，非官方出版物。

## 内容概览

- **封面与序章**：5 分钟看懂 `pstack` 全景、`/poteto-mode` 路由分诊台（Lab 00）、四层工程后厨架构、6 个核心思路与三类阅读路线。
- **全书 4 篇 12 章完整精读 + 13 个交互实验**（支持「精读 / 30 秒速览」切换、术语首次出现内联释义、多文件 Tab 源码对照抽屉、合书自测与 1/3/7/14 天间隔复习）：
  - **第一篇 · 建立心智模型**：01 米其林后厨与信任阶梯 · 02 代码库即记忆：园丁与纠错金字塔
  - **第二篇 · 日常主干工作流**：03 安装、配置与跨宿主适配 · 04 单入口 `/poteto-mode` · 05 动手前先看懂 · 06 用代码做设计 · 07 构建、防漂移与反 Slop 洁癖
  - **第三篇 · 验证设施与过夜外环**：08 验证即基础设施 · 09 形式化验证与 `/statechart` · 10 独立交付、过夜循环与内外双环自动化
  - **第四篇 · 驾驭与系统进化**：11 24 条工程原则 · 12 把 `pstack` 变成你的
- **速查图谱（`Cmd+K`）**：覆盖 36 个操作技能、24 条工程原则、22 套任务剧本、6 个核心思路与 9 类常见场景，一键直达章节与对应源文件。
- **单文件离线导出**：支持打包出零外部依赖的 `output/后厨之艺.html`，字体、徽标、插图与全部源码快照全部内嵌。

## 本地运行与导出

- 安装依赖：`npm install`
- 开发预览：`npm run dev`
- 构建静态站点：`npm run build`
- 导出单文件离线版：`npm run export`（产物位于 `output/后厨之艺.html`）
- 运行 Playwright 与无障碍验证：`npm test`

## 规划与来源文档

- [仓库深度分析](docs/repo-analysis.md)
- [背景资料与访谈语料库](docs/research-sources.md)
- [全书规划方案](docs/book-plan.md)
- [视觉设计系统](DESIGN.md)
- [插图风格圣经](docs/illustrations/STYLE-BIBLE.md)
