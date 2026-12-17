import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const installer = fileURLToPath(new URL('./install-skills.mjs', import.meta.url));
const root = fileURLToPath(new URL('../', import.meta.url));
const skillNames = readdirSync(join(root, 'skills'));
const folders = ['.agents/skills', '.claude/skills', '.config/opencode/skills', '.cursor/skills',
  '.gemini/skills', '.gemini/config/skills', '.copilot/skills'];

function run(home, ...args) {
  const res = spawnSync(process.execPath, [installer, '--home', home, ...args], { encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr);
  return res;
}
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'agent-setup-check-'));
  t.after(() => {
    assert.equal(dirname(dir), tmpdir());
    assert.match(dir, /agent-setup-check-[^\\/]+$/);
    rmSync(dir, { recursive: true, force: true });
  });
  return dir;
}

test('preview does not write; all targets get identical shared skill bytes', (t) => {
  const home = fixture(t);
  assert.match(run(home, '--dry-run').stdout, /Would Install skill/);
  assert.deepEqual(readdirSync(home), []);
  run(home);
  for (const folder of folders) {
    for (const skill of skillNames) {
      assert.deepEqual(readFileSync(join(home, folder, skill, 'SKILL.md')),
        readFileSync(join(root, 'skills', skill, 'SKILL.md')));
    }
    for (const excluded of ['rei-fallback', 'exploit-dev', 'brandkit', 'gpt-taste', 'unified-memory']) {
      assert.equal(existsSync(join(home, folder, excluded)), false);
    }
  }
  for (const folder of folders) {
    const taste = join(home, folder, 'design-taste-frontend');
    const entry = readFileSync(join(taste, 'SKILL.md'), 'utf8');
    assert.match(entry, /Regular Taste mode/);
    assert.match(entry, /GPT Taste mode/);
    for (const mode of ['regular', 'gpt']) {
      const guide = join('references', mode + '-taste-mode.md');
      assert.deepEqual(readFileSync(join(taste, guide)),
        readFileSync(join(root, 'skills', 'design-taste-frontend', guide)));
    }
  }
  assert.ok(existsSync(join(home, '.agents', 'skills', 'roblox-architecture', 'SKILL.md')));
  for (const id of ['game-studio', 'game-playtest', 'game-ui-frontend', 'phaser-2d-game', 'react-three-fiber-game', 'sprite-pipeline', 'three-webgl-game', 'web-3d-asset-pipeline', 'web-game-foundations']) assert.equal(existsSync(join(home, '.agents', 'skills', id)), false);
  for (const id of ['unity-agent-workflows', 'touchdesigner-mcp', 'threejs']) assert.ok(existsSync(join(home, '.agents', 'skills', id, 'SKILL.md')));
  const doc = readFileSync(join(home, '.gemini', 'GEMINI.md'), 'utf8');
  assert.equal(doc.split('<!-- agent-setup:unified:start -->').length, 2);
  assert.match(doc, /Default communication:.*caveman.*i-have-adhd/);
  assert.match(doc, /Posture|posture-assessment/);
  for (const id of ['caveman', 'i-have-adhd', 'gmail-skill', 'git-workflow', 'error-handling',
    'growth-log', 'inherit-legacy-style', 'production-audit', 'plankton-code-quality',
    'posture-assessment', 'incident-triage']) {
    for (const folder of folders) assert.ok(existsSync(join(home, folder, id, 'SKILL.md')));
  }
  for (const id of ['codex-app-threads', 'codex-computer-use', 'codex-in-app-browser',
    'codex-router', 'codex-router-media']) {
    assert.ok(existsSync(join(home, '.agents', 'skills', id, 'SKILL.md')));
    for (const folder of folders.slice(1)) assert.equal(existsSync(join(home, folder, id)), false);
  }
  assert.match(doc, /frontend-design/);
  assert.match(doc, /Record a walkthrough or demo[^\n]+ui-demo/);
  assert.match(doc, /Benchmark a change[^\n]+testing[^\n]+benchmark-optimization-loop/);
  const testing = readFileSync(join(home, '.agents', 'skills', 'testing', 'SKILL.md'), 'utf8');
  assert.match(testing, /Measure a baseline[^\n]+benchmark-optimization-loop/);
  for (const folder of folders) {
    for (const [skill, reference] of [
      ['testing', 'verification-maps.md'],
      ['testing', 'hard-bug-diagnosis.md'],
      ['agent-workflows', 'repeat-mistake-guardrails.md'],
    ]) {
      const route = join(skill, 'references', reference);
      const installedGuide = readFileSync(join(home, folder, skill, 'SKILL.md'), 'utf8');
      assert.ok(installedGuide.includes('references/' + reference));
      assert.deepEqual(readFileSync(join(home, folder, route)), readFileSync(join(root, 'skills', route)));
    }
  }
  const frontend = readFileSync(join(home, '.agents', 'skills', 'frontend-design', 'SKILL.md'), 'utf8');
  assert.match(frontend, /Record a walkthrough[^\n]+ui-demo/);
  for (const id of ['ui-demo', 'benchmark-optimization-loop']) {
    const license = readFileSync(join(home, '.agents', 'skills', id, 'LICENSE.txt'), 'utf8');
    assert.match(license, /MIT License/);
  }
  assert.match(readFileSync(join(home, '.copilot', 'copilot-instructions.md'), 'utf8'), /agent-workflows/);
  assert.equal(existsSync(join(home, '.opencode')), false);
  assert.match(run(home).stdout, /0 action\(s\), 0 different existing skill/);
});

test('target selection preserves an existing skill and user instructions', (t) => {
  const home = fixture(t);
  const folder = join(home, '.claude', 'skills', 'ui-mockups');
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'SKILL.md'), 'Existing custom skill');
  const rules = join(home, '.claude', 'CLAUDE.md');
  writeFileSync(rules, 'Personal rule\r\n\r\n<!-- agent-setup:unified:start -->\r\nOld setup\r\n<!-- agent-setup:unified:end -->\r\n\r\nSecond personal rule\r\n');
  const res = run(home, '--targets', 'claude');
  assert.match(res.stderr, /Preserving different existing skill/);
  assert.equal(readFileSync(join(folder, 'SKILL.md'), 'utf8'), 'Existing custom skill');
  const updated = readFileSync(rules, 'utf8');
  assert.ok(updated.startsWith('Personal rule\r\n\r\n'));
  assert.ok(updated.endsWith('\r\n\r\nSecond personal rule\r\n'));
  assert.doesNotMatch(updated, /Old setup/);
  assert.equal(existsSync(join(home, '.codex')), false);
  assert.equal(existsSync(join(home, '.copilot')), false);
});
