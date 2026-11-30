# 《后厨之艺》专属插图与信息图风格圣经（STYLE-BIBLE v2 · 对齐官方绘本风）

> 基于用户提供的 3 张 `@poteto` 官方风格参考图（`Complete Guide to pstack Pt. 1 / Pt. 2` 封面与 Matt Pocock 访谈卡通图），结合 `JimLiu/baoyu-skills` 分文件模板与宝玉「双参考图直投法」修订定稿。

---

## 1. 全局配置（等价于 `baoyu` 的 `EXTEND.md`）

```yaml
project: 后厨之艺 · pstack 交互式读本
language: zh-CN
aspect_ratio: 16:9
resolution: high (16:9 storybook watercolor editorial infographic)
output_dir: public/illustrations/
prompt_dir: docs/illustrations/prompts/
references:
  - ref_01: docs/illustrations/references/ref-poteto-pt1.jpg   # 室内暖光书桌/工坊质感、深青毛衣、白圆球小助手、金薯印章
  - ref_02: docs/illustrations/references/ref-poteto-pt2.jpg   # 摊开书页微缩生态 diorama、土豆菜园、桥梁原型与探索场景
  - ref_03: public/pstack-logo.png                             # 烤红薯标志细节与弯眼笑表情参考
  - style_anchor: docs/illustrations/references/style-anchor.png # 01号样图验收通过后锁定
```

---

## 2. 从官方参考图拆解出的 5 个核心视觉锚点

对比 `ref-poteto-pt1.jpg` 与 `ref-poteto-pt2.jpg`，`@poteto` 的标志性世界观远比普通线条插画更温暖迷人——是**「吉卜力感温暖绘本水彩 × 钢笔微缩工坊（Storybook Ink & Watercolor Diorama）」**：

1. **主角形象锚点（`@poteto` / 土豆主厨）**：
   - Q 版温暖绘本少女工程师：大而有神的温暖栗棕色圆眼（或开心弯眼笑）、**纤细金丝圆框眼镜**、蓬松微卷的深棕黑长发（发梢带自然碎发）、柔和淡粉腮红、身穿**深松青色针织毛衣（deep pine-teal knit sweater）**（后厨/园丁场景可叠加米白亚麻围裙或小厨师帽/草帽）。
   - 常以“微微伏案、手持铅笔/指挥棒/烤土豆，专注又愉快地俯瞰或照料微缩工坊”的视角出现。
2. **Agent 配角锚点（白色圆球蓝眼小精灵 · Orb Sprites）**：
   - **极其关键的统一符号**（直接承袭 `Pt. 1` 与 `Pt. 2` 封面）：所有 AI Agent 都画成**圆滚滚的奶油白/淡冰蓝阴影圆球小精灵**，脸上只有**两颗简洁的钴蓝色竖椭圆豆豆眼**，配短小的蓝灰色小脚与小手！
   - 不同分工靠迷你道具区分：拿蓝图平板（架构）、举放大镜（审查/排查）、戴黄安全帽推装满小土豆的独轮车（构建/迁移）、举绿 ✓ / 红 ✗ 卡片（验证裁决）、戴小厨师帽（后厨执行）、拿水壶/小剪刀（园丁）。
3. **土豆与工坊标志道具（Signature Motifs）**：
   - 随处可见温柔有趣的土豆彩蛋：**微笑的小金土豆雕塑 / 叠叠土豆塔 / 黄铜土豆印章与红薯蜡封 / 挂在树枝上的土豆小旗 / 冒热气的烤红薯马克杯**。
   - 复古温暖的工艺细节：暖黄黄铜台灯、原木工作台、摊开的厚书页、皮面笔记本、小盆绿植、星芒小金点（sparkles）。
4. **媒介、笔触与纸面配色锚点（Seamless Warm Parchment）**：
   - **手绘深咖/棕褐色细钢笔线稿 + 柔和透明水彩与水粉晕染（watercolor wash & soft matte gouache）**，带温润的水彩纸纤维肌理。
   - 色彩体系与本书 `DESIGN.md` 严丝合缝：
     - **暖奶油羊皮纸底色**（`#FBF7EE`，高留白，自然融进网页阅读区）
     - **焦糖红薯陶土色**（`#B5482B`，主标题强调、红旗、重点路径）
     - **深松青色**（`#1E4347`，主标题、毛衣、天鹅绒垫、沉稳锚点）
     - **暖麦金 / 黄铜色**（`#D69C3E`，台灯暖光、印章、土豆与小星芒）
     - **植物鼠尾草绿**（`#5B7A50`，菜园、绿植与 `PASS` 标）
     - **钴蓝点缀**（`#3569B8`，圆球小精灵的竖眼与蓝图纸张）
   - **防色号泄漏铁律**：任何色号（`#hex`）或色名只做渲染指导，严禁作为可见文字画进图中。
5. **中文字体与信息图克制规范**：
   - 保留 `Pt. 1 / Pt. 2` 的**清爽手绘编辑大标题**风格（深松青或焦糖陶土手绘粗体，带几笔轻松的手绘强调短线/小星芒），配合**极简、清晰的中文标签**（每处 2–8 字，绝不堆长段文字）。
   - 画面遵循 **≥25% 暖纸留白**、清晰视觉动线（从左到右或分区工坊），保证缩小到网页正文宽度（~800px）时所有汉字依然一眼锐利可读。

---

## 3. 通用 System Prompt 模板（每张图生成时共用）

```markdown
Create a charming, warm, hand-drawn storybook watercolor-and-ink editorial infographic illustration in 16:9 widescreen aspect ratio, strictly matching the exact visual universe of the attached reference images (ref-poteto-pt1.jpg and ref-poteto-pt2.jpg).

ART STYLE & CHARACTER CONSISTENCY:
- Medium: delicate hand-inked sepia/espresso line art with soft layered watercolor washes and subtle matte gouache shading on warm textured cream parchment paper (#FBF7EE). Cozy Studio Ghibli / indie editorial storybook atmosphere with tiny golden sparkle accents.
- Main character (@poteto): the exact cute chibi-storybook female engineer from the references — tousled dark brown-black wavy hair with loose strands, delicate thin round gold-wire glasses, bright warm chestnut-brown eyes (or cheerful closed-eye smile), soft rosy blush, wearing her signature cozy deep pine-teal knit sweater (optionally layered with a cream chef apron or gardening apron as the scene requires).
- AI Agent helpers: the exact adorable smooth round white orb sprites from the references — soft spherical white bodies with gentle cool-white shading, TWO simple vertical cobalt-blue oval eyes, and tiny stubby blue-grey feet/hands. Differentiate their roles using cute miniature props (tiny chef hats, blue wireframe blueprints, magnifying glasses, yellow hard hats, tiny wooden wheelbarrows, green check / red cross badges).
- Signature warm craft motifs: tiny smiling golden-brown potatoes, a brass potato seal or steaming roasted sweet potato cup, warm wooden workbenches, brass desk lamps, open illustrated books, and lush little green sprouts/potted plants.

COLOR HARMONY (rendering guidance ONLY — NEVER print color names, hex codes, or palette legends as text in the image):
- Warm cream-parchment background (#FBF7EE) with generous clean whitespace around the top title and margins so it integrates seamlessly onto a warm light book page.
- Deep pine-teal (#1E4347) and roasted terracotta (#B5482B) for hand-lettered display headings and key visual accents.
- Warm brass gold (#D69C3E), botanical sage green (#5B7A50), cobalt blue (#3569B8 for orb eyes and blueprints), and muted brick red (#B94332 for warning/error markers).

CHINESE TYPOGRAPHY & INFOGRAPHIC CLARITY:
- Clear, uncluttered visual storytelling divided into legible zones with obvious reading flow.
- All visible text MUST be clean, crisp, easily readable Simplified Chinese (plus exact short English code commands where specified), rendered in neat hand-lettered storybook editorial typography matching the Pt. 1 / Pt. 2 cover lettering feel.
- Render ONLY the exact text labels listed in the prompt. Do not add random extra captions, gibberish pseudo-characters, watermarks, or UI overlay badges (such as "X 文章").

NEGATIVE CONSTRAINTS:
- NO dark cyberpunk scenes, NO neon glows, NO photorealism, NO glossy 3D CGI, NO boxy cube robots (MUST use the round white blue-eyed orb sprites), NO cluttered dense paragraphs, NO misspelled or garbled Chinese characters, NO hex codes written on canvas, NO social-media UI tags or watermarks.
```
