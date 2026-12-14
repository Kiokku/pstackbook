# `@poteto` 推文追踪与入书分诊规范

本目录用于记录 `pstackbook` 对 Lauren Tan（`@poteto`）最新 X 推文的定时巡检结果、入书评级与改动提案。

> **核心原则**：定时巡检负责**采集、归档、分诊、写提案与开 GitHub Issue**；**绝不无人值守直接修改电子书正文**（`src/chapters.js`、`src/atlasData.js`、`docs/research-sources.md`），由人工审阅提案后决定是否合入。

---

## 一、目录结构

- `docs/tracker/README.md`：本规范文件（分诊标准与提案模板）
- `docs/tracker/poteto-ledger.json`：去重与状态账本（记录已扫描 `tweet_id`、评级、提案路径与 Issue 链接）
- `docs/tracker/proposals/YYYY-MM-DD-<slug>.md`：命中 P0/P1 时生成的结构化更新提案

---

## 二、P0–P3 入书分诊标准（Triage Rubric）

每次巡检将新推文与 `docs/research-sources.md` 的「心智模型 × 章节映射矩阵」及 `src/chapters.js` 现有内容比对，给出唯一评级：

| 级别 | 定义 | 动作 |
|---|---|---|
| **P0 · 必须更新** | `pstack` 发新版本 / 新增或废弃核心 Skill；发布新的 X 长文（`/article/`）或系统演讲；提出新心智模型、方法论转向或关键工程数据更新 | 写入 `poteto-ledger.json` + 生成提案文件 + 自动开 GitHub Issue（`content-update`） |
| **P1 · 建议增补** | 高密度实战 Prompt、工作流技巧、对书中已有概念的明显演进或高质量反例（适合补充为案例框、进阶小节、术语或实验素材） | 写入 `poteto-ledger.json` + 生成提案文件 + 自动开 GitHub Issue（`content-update`） |
| **P2 · 仅归档观察** | 有价值的工程碎片观点、推荐社区 Skill、尚在早期实验阶段的想法 | 仅写入 `poteto-ledger.json`（标记 `status: "archived"`），暂不开 Issue |
| **P3 · 忽略** | 日常生活、纯玩梗、无新增工程信息量的短回复或转发 | 仅写入 `poteto-ledger.json`（标记 `status: "skipped"`） |

---

## 三、提案文件模板（`docs/tracker/proposals/YYYY-MM-DD-<slug>.md`）

```markdown
# [<P0|P1>] <简明中文标题>

- **来源链接**：<tweet_url>
- **发布时间**：<YYYY-MM-DD>
- **Tweet ID**：`<tweet_id>`
- **建议评级**：`<P0|P1>`
- **建议落位章节**：<如：第 04 章 · Delusional Prompts / 第 08 章>
- **是否涉及图谱/术语/实验**：<是/否，说明涉及 src/atlasData.js、Glossary 或 Labs 的哪部分>

## 1. 核心摘要（中文）
<3–5 条要点概括>

## 2. 入书理由与现有内容对照
- **关系类型**：新增概念 / 已有概念演进 / 数据或结论修正 / 实战案例补充
- **对照说明**：说明与 `docs/research-sources.md` 及 `src/chapters.js` 现有内容的差异与互补点。

## 3. 建议改动方案
1. `docs/research-sources.md`：<补充到时间线哪一行>
2. `src/chapters.js`：<具体章节与插入位置、建议写什么>
3. `src/atlasData.js` / 术语 / 实验：<如需修改则写明，否则写“无”>

## 4. 原文备份（含自回复 Thread）
> 保存全文以防日后原帖编辑或删除。

\```text
<verbatim text>
\```
```

---

## 四、人工拍板后的标准更新闭环

确认采纳某条提案或 GitHub Issue 后，按以下顺序完成入书：
1. 更新 `docs/research-sources.md`、`src/chapters.js`（及必要的 `src/atlasData.js` / 实验）；
2. 做一轮去 AI 味润色与术语核对；
3. 将 `docs/tracker/poteto-ledger.json` 中对应条目的 `status` 更新为 `merged`；
4. 运行 `npm run build && npm test && npm run export` 验证；
5. 合并进 `main`（自动触发 GitHub Pages 部署）并关闭对应 GitHub Issue。
