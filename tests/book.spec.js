import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';

test.describe('后厨之艺 · pstack 交互式读本（全书 12 章）', () => {
  test('cover & prologue render cleanly with Router Triage Lab and zero axe violations', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('先扎深');
    // Cover hero lab switches cases
    await page.getByRole('tab', { name: '睡前过夜大迁移' }).click();
    await expect(page.locator('.triage-highlight')).toContainText('autonomous-run.md');
    // No horizontal overflow
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
    // Axe accessibility check
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Cmd+K 5-dimension Atlas searches across 60 skills & jumps to chapter with forced source tab', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: /速查图谱/ }).click();
    const search = page.getByRole('searchbox', { name: /全局检索/ });
    await expect(search).toBeVisible();
    await search.fill('statechart');
    await page.locator('dialog.atlas-dialog').getByRole('button', { name: /\/statechart/ }).first().click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('形式化验证');
    await expect(page.locator('.source-path-bar code')).toContainText('skills/statechart/SKILL.md');

    // Also verify v0.15.51 /no-prose skill jump & source tab
    await page.getByRole('button', { name: /速查图谱/ }).click();
    await search.fill('no-prose');
    await page.locator('dialog.atlas-dialog').getByRole('button', { name: /\/no-prose/ }).first().click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('把 pstack 变成你的');
    await expect(page.locator('.source-path-bar code')).toContainText('skills/no-prose/SKILL.md');
  });

  test('Chapter 01 Trust Ladder Lab, Illustration Lightbox, Quick/Deep mode, Recall, and localStorage persistence', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/#/ch01-kitchen-ladder');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('米其林后厨与信任阶梯');

    // Theme illustration renders and opens native lightbox dialog
    const illusBtn = page.getByRole('button', { name: /放大查看插图/ });
    await expect(illusBtn).toBeVisible();
    await illusBtn.click();
    await expect(page.locator('dialog.illus-dialog')).toHaveAttribute('open', '');
    await page.getByRole('button', { name: '关闭大图预览' }).click();
    await expect(page.locator('dialog.illus-dialog')).not.toHaveAttribute('open', '');

    // Interactive lab rung switch updates computed verdict
    await page.getByRole('button', { name: /4 级 · 环境硬约束/ }).click();
    await expect(page.locator('.lab-verdict')).toContainText('健康无畏并行区');

    // Switch to Quick 30s mode and back to Deep mode
    await page.getByRole('button', { name: '30 秒速览' }).click();
    await expect(page.getByText('速览要点导航')).toBeVisible();
    await page.getByRole('button', { name: '精读模式' }).click();

    // Save note + mark practiced -> reload -> persists
    const note = page.locator('textarea');
    await note.fill('先为项目做 /create-verification-skill');
    await page.getByRole('button', { name: /完成回忆/ }).click();
    await page.reload();
    await expect(page.locator('textarea')).toHaveValue('先为项目做 /create-verification-skill');
    await expect(page.locator('.foot-progress-row strong')).toContainText('1 / 12');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Chapter 04 Prompt Clinic Lab & Multi-File Source Drawer tab switching', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/#/ch04-poteto-mode');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('/poteto-mode');

    // Toggle bad vs good prompt in Lab 04
    await page.getByRole('tab', { name: /反例/ }).click();
    await expect(page.locator('.clinic-warn-list')).toContainText('提前塞入未经证实的猜测');
    await page.getByRole('tab', { name: /正例/ }).click();
    await page.getByRole('button', { name: /只读不改/ }).click();
    await expect(page.locator('.clinic-result code')).toContainText('investigation.md');

    // Toggle Delusional Prompts sandbox tab + guardrail switch + deep-dive example cards
    await page.getByRole('tab', { name: /妄想级 Prompt/ }).click();
    await expect(page.locator('.clinic-result code')).toContainText('benchmark-checklist');
    await page.locator('.guardrail-toggle-btn').click();
    await expect(page.locator('.clinic-warn-list')).toContainText('假加速');
    await expect(page.locator('.example-card')).toHaveCount(5);

    // Multi-file source drawer switches to worker.md
    await page.getByRole('tab', { name: 'worker.md' }).click();
    await expect(page.locator('.source-path-bar code')).toContainText('skills/poteto-mode/worker.md');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Chapter 08 Verification Proof Lab & Benchmark Audit', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/#/ch08-verification-infra');
    await page.locator('.proof-item').first().getByRole('button', { name: '打回 REJECT' }).click();
    await expect(page.locator('.proof-reveal').first()).toContainText('判断准确');

    await page.getByRole('tab', { name: /演练 B/ }).click();
    await page.getByRole('button', { name: /运行 \/benchmark-checklist/ }).first().click();
    await expect(page.locator('.bench-verdict').first()).toContainText('假提速');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Mobile 390px layout has zero horizontal overflow and native modal source dialog', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#/ch04-poteto-mode');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    await page.getByRole('button', { name: /查看本章.*原文/ }).click();
    await expect(page.locator('dialog.source-dialog')).toHaveAttribute('open', '');
    await page.getByRole('button', { name: '关闭原文对话框' }).click();
    await expect(page.locator('dialog.source-dialog')).not.toHaveAttribute('open', '');

    // Verify Chapter 03 (4-host sandbox & 5-col comparison table) has zero horizontal overflow on 390px mobile
    await page.goto('/#/ch03-setup-harness');
    const ch03Overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(ch03Overflow).toBe(false);
  });

  test('Phase 2 chapters render full prose, interactive labs, new banners, and zero axe violations', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    // Chapter 02: Gardener Pyramid Lab + banner illustration
    await page.goto('/#/ch02-gardener-pyramid');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('园丁与纠错金字塔');
    await expect(page.getByRole('button', { name: /放大查看插图/ })).toBeVisible();
    await page.getByRole('button', { name: /架构隐藏导出/ }).click();
    await expect(page.locator('.lab-verdict')).toContainText('最高杠杆');

    // Chapter 03: Setup Sandbox Lab (Cursor / Claude Code / AGY / Codex)
    await page.goto('/#/ch03-setup-harness');
    await page.getByRole('tab', { name: 'Claude Code' }).click();
    await expect(page.locator('.lab-card .prompt-preview-head')).toContainText('~/.claude/rules/pstack-models.md');
    await page.getByRole('tab', { name: 'Antigravity (AGY)' }).click();
    await expect(page.locator('.lab-card .prompt-preview-head')).toContainText('~/.gemini/config/plugins/pstack/rules/AGENTS.md');
    await expect(page.locator('.lab-card .prompt-code')).toContainText('agy plugin validate');
    await page.getByRole('tab', { name: 'OpenAI Codex' }).click();
    await expect(page.locator('.lab-card .prompt-preview-head')).toContainText('~/.codex/config.toml');
    await expect(page.locator('.lab-card .clinic-row code')).toContainText('$pstack:poteto-mode');

    // Chapter 07: Comment Sicko Lab
    await page.goto('/#/ch07-build-anti-slop');
    await page.locator('.proof-item').first().getByRole('button', { name: '直接删除' }).click();
    await expect(page.locator('.proof-reveal').first()).toContainText('判决一致');

    // Chapter 09: Statechart Bugpath Lab
    await page.goto('/#/ch09-formal-statechart');
    await expect(page.locator('.lab-verdict')).toContainText('NoDoubleCommit');
    await page.getByRole('tab', { name: /Fencing Token/ }).click();
    await expect(page.locator('.lab-verdict')).toContainText('148');

    // Chapter 10: Overnight & Shipping Stack Ceiling Lab
    await page.goto('/#/ch10-overnight-loops');
    await page.getByRole('tab', { name: /PR 栈天花板/ }).click();
    await expect(page.locator('.lab-verdict')).toContainText('2 / 4');

    // Chapter 11: Principle Steering Lab
    await page.goto('/#/ch11-principles');
    await page.getByRole('button', { name: 'Subtract Before You Add' }).click();
    await expect(page.locator('.lab-verdict')).toContainText('点名精准');

    // Chapter 12: Skill Diet Lab + axe audit
    await page.goto('/#/ch12-make-it-yours');
    await page.getByRole('button', { name: /第一刀/ }).click();
    await page.getByRole('button', { name: /第二刀/ }).click();
    await page.getByRole('button', { name: /第三刀/ }).click();
    await expect(page.locator('.lab-verdict')).toContainText('14 行');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Offline self-contained HTML runs with zero network requests', async ({ page }) => {
    const htmlPath = path.resolve('output/后厨之艺.html');
    const requests = [];
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith('http://') || url.startsWith('https://')) {
        requests.push(url);
        return route.abort();
      }
      return route.continue();
    });
    await page.goto(`file://${htmlPath}`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('先扎深');
    expect(requests).toEqual([]);
  });
});
