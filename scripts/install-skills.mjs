import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const targetNames = ['codex', 'claude', 'opencode', 'cursor', 'gemini', 'antigravity', 'copilot'];
const sharedRoot = join(repo, 'skills');
const start = '<!-- agent-setup:unified:start -->';
const end = '<!-- agent-setup:unified:end -->';
const superseded = new Set([
  'brandkit', 'stitch-design-taste', 'gpt-taste', 'high-end-visual-design',
  'industrial-brutalist-ui', 'minimalist-ui', 'image-to-code', 'imagegen-frontend-mobile',
  'imagegen-frontend-web', 'redesign-existing-projects', 'unslop',
]);
const nativeExtras = {
  codex: ['caveman', 'game-playtest', 'game-studio', 'game-ui-frontend', 'grill-me', 'grilling',
    'i-have-adhd', 'phaser-2d-game', 'ponytail-audit', 'ponytail-debt',
    'ponytail-gain', 'ponytail-help', 'ponytail-review', 'react-three-fiber-game',
    'sprite-pipeline', 'three-webgl-game', 'touchdesigner-mcp', 'unity-agent-workflows',
    'web-3d-asset-pipeline'],
  claude: ['ponytail-audit', 'ponytail-debt', 'ponytail-gain', 'ponytail-help', 'ponytail-review'],
};
const status = (p) => {
  try { return lstatSync(p); } catch (err) { if (err.code !== 'ENOENT') throw err; }
};

function options(argv) {
  let target = 'all', home = homedir(), isolated = false, dry = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') dry = true;
    else if ((arg === '--targets' || arg === '--home') && argv[i + 1] && !argv[i + 1].startsWith('--')) {
      if (arg === '--targets') target = argv[++i];
      else { home = resolve(argv[++i]); isolated = true; }
    } else throw new Error('Unknown or incomplete option: ' + arg);
  }
  const selected = target === 'all' ? targetNames : [...new Set(target.split(','))];
  if (selected.some((name) => !targetNames.includes(name))) throw new Error('Supported targets: ' + targetNames.join(', '));
  return { home, env: isolated ? {} : process.env, selected, dry };
}

function layout(home, env) {
  const codex = resolve(env.CODEX_HOME || join(home, '.codex'));
  const claude = resolve(env.CLAUDE_CONFIG_DIR || join(home, '.claude'));
  const open = resolve(env.OPENCODE_CONFIG_DIR || join(env.XDG_CONFIG_HOME || join(home, '.config'), 'opencode'));
  const gemini = join(home, '.gemini');
  const copilot = resolve(env.COPILOT_HOME || join(home, '.copilot'));
  return {
    codex: { skills: join(home, '.agents', 'skills'), guidance: join(codex, 'AGENTS.md') },
    claude: { skills: join(claude, 'skills'), guidance: join(claude, 'CLAUDE.md') },
    opencode: { skills: join(open, 'skills'), guidance: join(open, 'AGENTS.md') },
    cursor: { skills: join(home, '.cursor', 'skills') },
    gemini: { skills: join(gemini, 'skills'), guidance: join(gemini, 'GEMINI.md') },
    antigravity: { skills: join(gemini, 'config', 'skills'), guidance: join(gemini, 'GEMINI.md') },
    copilot: { skills: join(copilot, 'skills'), guidance: join(copilot, 'copilot-instructions.md') },
  };
}

function checkParents(path) {
  for (let loc = path; ; loc = dirname(loc)) {
    const st = status(loc);
    if (st && (st.isSymbolicLink() || !st.isDirectory())) throw new Error('Not an ordinary directory: ' + loc);
    if (dirname(loc) === loc) break;
  }
}

function tree(root, dir = root, result = new Map()) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, e.name);
    if (e.isSymbolicLink() || /^(?:\.git|\.env(?:\..*)?|\.npmrc|node_modules|__pycache__)$/i.test(e.name)) {
      throw new Error('Unexpected path in skill: ' + path);
    }
    if (e.isDirectory()) tree(root, path, result);
    else if (e.isFile()) result.set(path.slice(root.length + 1), readFileSync(path));
    else throw new Error('Unexpected path type: ' + path);
  }
  return result;
}

function checkSkill(src, name) {
  checkParents(src);
  const files = tree(src);
  const front = files.get('SKILL.md')?.toString().replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---(?:\n|$)/)?.[1];
  if (!front || !new RegExp('^name:\\s*["\\x27]?' + name + '["\\x27]?\\s*$', 'm').test(front) ||
      !/^description:\s*\S/m.test(front) || /^hooks:/m.test(front)) throw new Error('Invalid or hook-enabled skill: ' + src);
  return files;
}

function same(a, b) {
  return a.size === b.size && [...a].every(([name, bytes]) => bytes.equals(b.get(name) ?? Buffer.alloc(0)) && b.has(name));
}

function guidanceEdit(current, managed) {
  const old = current ?? '';
  const n = old.includes('\r\n') ? '\r\n' : '\n';
  const block = [start, managed.trim().replace(/\r?\n/g, n), end].join(n);
  const s = old.indexOf(start), e = old.indexOf(end);
  if (s < 0 && e < 0) return old + (old && !old.endsWith(n + n) ? (old.endsWith(n) ? n : n + n) : '') + block + n;
  if (s < 0 || e < s || old.indexOf(start, s + start.length) >= 0 || old.indexOf(end, e + end.length) >= 0) {
    throw new Error('Invalid agent-setup marker pair');
  }
  return old.slice(0, s) + block + old.slice(e + end.length);
}

function main() {
  if (process.argv.slice(2).includes('--help')) {
    console.log('Usage: install [--targets all|codex,claude,opencode,cursor,gemini,antigravity,copilot] [--dry-run] [--home PATH]');
    return;
  }
  const { home, env, selected, dry } = options(process.argv.slice(2));
  const routes = readFileSync(join(repo, 'instructions', 'unified-routing.md'), 'utf8');
  const shared = new Map(readdirSync(sharedRoot, { withFileTypes: true }).map((e) => {
    if (!e.isDirectory() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.name)) throw new Error('Unexpected skill directory: ' + e.name);
    return [e.name, join(sharedRoot, e.name)];
  }));
  const locations = layout(home, env);
  const managedRules = new Set();
  const steps = [];
  let conflicts = 0;
  for (const agent of selected) {
    const { skills, guidance } = locations[agent];
    checkParents(skills);
    const sources = new Map(shared);
    for (const name of nativeExtras[agent] ?? []) {
      if (!sources.has(name) && !superseded.has(name)) sources.set(name, join(repo, agent, 'skills', name));
    }
    if (agent === 'codex') {
      const roblox = join(repo, 'codex', 'skills', 'roblox-brain');
      for (const dir of readdirSync(roblox, { withFileTypes: true })) {
        if (dir.isDirectory() && /^roblox-[a-z0-9-]+$/.test(dir.name)) {
          if (sources.has(dir.name)) throw new Error('Duplicate Roblox skill: ' + dir.name);
          sources.set(dir.name, join(roblox, dir.name));
        }
      }
    }
    for (const [name, src] of sources) {
      const files = checkSkill(src, name);
      const dest = join(skills, name);
      const target = status(dest);
      if (target?.isSymbolicLink() || (target && !target.isDirectory())) throw new Error('Unsafe skill destination: ' + dest);
      if (!target) steps.push({ dest, label: 'Install skill', run: () => {
        checkParents(skills);
        if (status(dest)) throw new Error('Skill appeared during install: ' + dest);
        mkdirSync(skills, { recursive: true });
        cpSync(src, dest, { recursive: true, force: false, errorOnExist: true });
      } });
      else if (!same(files, tree(dest))) {
        conflicts++;
        console.warn('Preserving different existing skill: ' + dest);
      }
    }

    if (agent === 'codex') {
      const dst = join(dirname(skills), 'references');
      const src = join(repo, 'codex', 'references');
      if (status(src) && !status(dst)) {
        checkParents(dirname(dst));
        tree(src);
        steps.push({ dest: dst, label: 'Install Codex references', run: () => cpSync(src, dst, { recursive: true, force: false, errorOnExist: true }) });
      }
    }
    if (guidance && !managedRules.has(guidance)) {
      managedRules.add(guidance);
      checkParents(dirname(guidance));
      const st = status(guidance);
      if (st && (st.isSymbolicLink() || !st.isFile())) throw new Error('Unsafe instruction destination: ' + guidance);
      const old = st ? readFileSync(guidance, 'utf8') : undefined;
      const next = guidanceEdit(old, routes);
      if (next !== old) steps.push({ dest: guidance, label: 'Merge routing block', run: () => {
        checkParents(dirname(guidance));
        const now = status(guidance);
        if ((now && (!now.isFile() || now.isSymbolicLink())) || (now ? readFileSync(guidance, 'utf8') : undefined) !== old) {
          throw new Error('Instructions changed during install: ' + guidance);
        }
        mkdirSync(dirname(guidance), { recursive: true });
        writeFileSync(guidance, next, { encoding: 'utf8', flag: now ? 'w' : 'wx' });
      } });
    }
  }
  for (const step of steps) {
    if (!dry) step.run();
    console.log((dry ? 'Would ' : '') + step.label + ': ' + step.dest);
  }
  console.log((dry ? 'Dry run: ' : '') + steps.length + ' action(s), ' + conflicts + ' different existing skill(s) preserved.');
  if (selected.includes('cursor')) console.log('Cursor/Grok: for the same always-on routing, paste instructions/unified-routing.md into User Rules; skill files are installed automatically.');
}

try { main(); }
catch (error) { console.error(error.message); process.exitCode = 1; }
