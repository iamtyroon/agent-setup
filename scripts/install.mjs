import { spawnSync } from 'node:child_process';
import { accessSync, constants, existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { homedir } from 'node:os';
import { delimiter, dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { agentCliNames, installAgentCli } from './install-agent-cli.mjs';
import { packs, installPacks } from './install-packs.mjs';
import { featureNames, installWindowsFeatures } from './install-windows-features.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pinned = ['playwright@1.66.0', 'ctx7@0.13.5', '@colbymchenry/codegraph@1.6.7'];
const t3 = 't3@0.1.16';
const toolNames = ['playwright', 'ctx7', 'codegraph', 't3', 'gh', ...agentCliNames];
const clients = ['codex', 'claude', 'opencode', 'cursor', 'gemini', 'antigravity', 'copilot'];
const editorNames = ['roblox', 'godot'];
const packNames = Object.keys(packs);

export function selection(value, options, defaults = options) {
  const text = value.trim();
  if (!text) return [...defaults];
  if (text === 'all') return [...options];
  if (text === 'none') return [];
  const choices = text.split(',').map(x => x.trim()).map(x => /^[1-9]\d*$/.test(x) ? options[Number(x) - 1] : x);
  if (choices.some(x => !options.includes(x))) throw new Error('Choose names or menu numbers separated by commas, all, or none.');
  return [...new Set(choices)];
}

export async function chooseInstall(ask, print = console.log, platform = process.platform) {
  async function menu(label, options, defaults) {
    print(label + ': ' + options.map((x, i) => (i + 1) + ') ' + x).join('   '));
    for (;;) {
      const answer = await ask('Comma-separated choices, all, or none [' + (defaults.join(',') || 'none') + ']: ');
      try { return selection(answer, options, defaults); } catch (e) { print(e.message); }
    }
  }
  const targets = await menu('Global skills by client', clients, clients);
  const tools = await menu('Command-line tools', toolNames, toolNames);
  const selectedPacks = await menu('Extra CLI packs (choose none to skip)', packNames, packNames);
  const editors = await menu('Optional editor connection guides (manual activation)', editorNames, []);
  const features = platform === 'win32' ? await menu('Optional Windows features (Administrator; WSL has no distro and may need a restart)', featureNames, []) : [];
  if (platform === 'win32') print('Windows features in plan: ' + (features.join(', ') || 'none') + '.');
  print('Plan: skills ' + (targets.join(', ') || 'none') + '; tools ' + (tools.join(', ') || 'none') + '; CLI packs ' + (selectedPacks.join(', ') || 'none') + '; editor guides ' + (editors.join(', ') || 'none') + '.');
  return {targets, tools, packs: selectedPacks, editors, features, approved: /^(y|yes)$/i.test((await ask('Apply this plan? [y/N]: ')).trim())};
}
const drivers = { codex: ['codex'], claudeAgent: ['claude'], opencode: ['opencode'], antigravity: ['agy', 'antigravity'] };
const isWin = process.platform === 'win32';

export function parse(args, platform = process.platform) {
  const flags = new Set();
  const skillArgs = [];
  let chosenTools, editors = [], selectedPacks, features = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (['--skills-only','--tools-only','--dry-run','--open-t3','--yes'].includes(arg)) {
      flags.add(arg);
      if (arg === '--dry-run') skillArgs.push(arg);
    } else if (['--tools','--editors','--targets','--home','--packs','--windows-features'].includes(arg)) {
      const value = args[++i];
      if (!value || value.startsWith('--')) throw new Error(arg + ' requires a value.');
      if (arg === '--tools') chosenTools = selection(value, toolNames);
      else if (arg === '--editors') editors = selection(value, editorNames);
      else if (arg === '--packs') selectedPacks = selection(value, packNames);
      else if (arg === '--windows-features') features = selection(value, featureNames);
      else skillArgs.push(arg, value);
    } else throw new Error('Unknown option: ' + arg);
  }
  if (flags.has('--skills-only') && (flags.has('--tools-only') || chosenTools?.length || selectedPacks?.length || features.length)) throw new Error('Choose skills-only or tools.');
  if (skillArgs.includes('--home') && !flags.has('--dry-run') && !flags.has('--skills-only')) throw new Error('--home is for isolated skills-only installs. Use --dry-run to preview tools.');
  if (flags.has('--tools-only') && skillArgs.some(x => x !== '--dry-run')) throw new Error('--tools-only does not accept skill location or target options.');
  if (features.length && platform !== 'win32') throw new Error('--windows-features is only available on Windows.');
  const tools = flags.has('--skills-only') ? [] : chosenTools ?? toolNames;
  if (flags.has('--open-t3') && !tools.includes('t3')) throw new Error('--open-t3 requires selecting T3.');
  return { flags, skillArgs, tools, editors, features, packs: selectedPacks ?? (flags.has('--yes') && !flags.has('--skills-only') ? packNames : []) };
}

export function presetWithProviders(template, available) {
  const providerInstances = {};
  for (const id of template.providers) {
    if (Object.hasOwn(drivers, id) && available.has(id)) providerInstances[id] = { driver: id, enabled: true };
  }
  const defaults = { ...template.server, providerInstances };
  if (defaults.defaultModelSelection && !Object.hasOwn(providerInstances, defaults.defaultModelSelection.instanceId)) {
    delete defaults.defaultModelSelection;
  }
  return { settings: defaults, client: { ...template.client } };
}

function detect(name) {
  const paths = [...(process.env.PATH ?? '').split(delimiter), join(homedir(), '.local', 'bin'), join(homedir(), '.t3', 'bin'), join(homedir(), '.aftman', 'bin')];
  const exts = isWin ? ['.exe', '.cmd', '.bat', ''] : [''];
  for (const dir of paths) {
    if (!dir || !isAbsolute(dir)) continue;
    for (const ext of exts) {
      const p = join(dir, name + ext);
      try { accessSync(p, constants.X_OK); if (!lstatSync(p).isDirectory()) return p; } catch {}
    }
  }
}

function run(cmd, args, capture = false) {
  const res = spawnSync(cmd, args, { encoding: 'utf8', stdio: capture ? 'pipe' : 'inherit' });
  if (res.error) throw res.error;
  if (res.status !== 0) throw new Error(cmd + ' exited with ' + (res.status ?? res.signal));
  return res.stdout?.trim() ?? '';
}

function npm(args, capture = false) {
  if (!isWin) return run('npm', args, capture);
  // Resolve npm's JS entrypoint on Windows; don't pass paths or input through cmd.exe.
  const exe = detect('npm');
  // The standard Windows Node installer and common version managers place npm beside node.
  const roots = [dirname(process.execPath), ...(exe ? [dirname(exe)] : [])];
  const cli = roots.map(p => join(p, 'node_modules', 'npm', 'bin', 'npm-cli.js')).find(existsSync);
  if (!cli) throw new Error('Could not find npm next to Node.js. Install Node.js with npm and retry.');
  return run(process.execPath, [cli, ...args], capture);
}

function install(name) {
  npm(['install', '--global', '--ignore-scripts', '--no-audit', '--no-fund', name]);
}

export function writeT3Preset(home, template, available) {
  const dir = join(home, 'userdata');
  const server = join(dir, 'settings.json');
  const client = join(dir, 'client-settings.json');
  if (existsSync(server) || existsSync(client)) return false;
  for (const p of [home, dir]) {
    if (existsSync(p)) {
      const st = lstatSync(p);
      if (!st.isDirectory() || st.isSymbolicLink()) throw new Error('T3 settings directory is not an ordinary directory.');
    }
  }
  const values = presetWithProviders(template, available);
  mkdirSync(dir, { recursive: true });
  writeFileSync(server, JSON.stringify(values.settings, null, 2) + '\n', { flag: 'wx' });
  writeFileSync(client, JSON.stringify(values.client, null, 2) + '\n', { flag: 'wx' });
  return true;
}

function bootstrap(flags, selected) {
  const present = new Set(Object.entries(drivers).filter(([, names]) => names.some(detect)).map(([id]) => id));
  const intelMac = process.platform === 'darwin' && process.arch === 'x64';
  const t3Path = detect('t3');
  const home = process.env.T3CODE_HOME ? resolve(process.env.T3CODE_HOME) : join(homedir(), '.t3');
  if (selected.includes('t3')) console.log('Provider CLIs detected: ' + ([...present].join(', ') || 'none') + ' (T3 verifies sign-in at launch).');
  if (flags.has('--dry-run')) {
    console.log('Selected tools: ' + selected.join(', ') + '.');
    if (selected.includes('playwright')) console.log('Would provision Playwright Chromium.');
    if (selected.includes('gh')) console.log('Would keep or install GitHub CLI where supported; no sign-in is performed.');
    if (!selected.includes('t3')) return;
    console.log(t3Path ? 'Would keep installed T3.' : intelMac ? 'Would install T3 desktop with Homebrew.' : 'Would install T3 Code with ' + t3 + '.');
    console.log('Would seed portable T3 preferences only if neither settings file exists.');
    return;
  }
  const errors = [];
  const attempt = (label, op) => {
    try { op(); return true; }
    catch (e) { errors.push(label); console.error(label + ': ' + e.message); return false; }
  };
  let globalRoot;
  if (selected.some(x => x !== 'gh')) attempt('Find global npm packages', () => {
    globalRoot = npm(['root', '--global'], true);
    if (!isAbsolute(globalRoot)) throw new Error('npm did not return an absolute package path.');
  });
  const packageInstalled = name => globalRoot && existsSync(join(globalRoot, name, 'package.json'));
  if (globalRoot) {
    const specs = [['playwright', pinned[0], 'playwright'], ['ctx7', pinned[1], 'ctx7'], ['codegraph', pinned[2], '@colbymchenry/codegraph']];
    for (const [key, pkg, directory] of specs) {
      if (!selected.includes(key)) continue;
      if (packageInstalled(directory) || (directory === 'ctx7' && detect('ctx7')) ||
          (directory === '@colbymchenry/codegraph' && detect('codegraph'))) {
        console.log('Preserving existing ' + directory + '.');
      } else attempt('Install ' + pkg, () => install(pkg));
    }
    if (selected.includes('playwright') && packageInstalled('playwright')) {
      attempt('Install Playwright Chromium', () => run(process.execPath, [join(globalRoot, 'playwright', 'cli.js'), 'install', 'chromium']));
    }
  }
  let haveT3 = !!t3Path || !!packageInstalled('t3');
  if (selected.includes('t3') && !haveT3) {
    if (intelMac) {
      haveT3 = attempt('Install T3 Desktop', () => run('brew', ['install', '--cask', 't3-code']));
    } else {
      haveT3 = attempt('Install T3 Code', () => {
        install(t3);
        if (globalRoot) run(process.execPath, [join(globalRoot, 't3', 'bin', 't3.mjs'), '--version']);
      });
    }
  }
  if (selected.includes('t3') && haveT3) {
    attempt('Prepare T3 preferences', () => {
      const template = JSON.parse(readFileSync(join(root, 'instructions', 't3-portable.json'), 'utf8'));
      console.log(writeT3Preset(home, template, present) ? 'Prepared T3 presets for this machine.' : 'Preserving existing T3 settings.');
    });
    console.log('Start T3 Code locally. It uses the provider CLIs on this machine. If a provider is not ready, check Settings → Providers.');
    if (flags.has('--open-t3') && !errors.length) {
      attempt('Start local T3', () => {
        const pkg = globalRoot && join(globalRoot, 't3', 'bin', 't3.mjs');
        if (pkg && existsSync(pkg)) run(process.execPath, [pkg, '--host', '127.0.0.1']);
        else if (!isWin && t3Path) run(t3Path, ['--host', '127.0.0.1']);
        else console.log('Open the existing T3 Code app, or run t3 --host 127.0.0.1 in your terminal.');
      });
    }
  }
  if (selected.includes('gh')) {
    if (detect('gh')) console.log('Preserving existing GitHub CLI.');
    else if (isWin && detect('winget')) attempt('Install GitHub CLI', () => run('winget', ['install', '--id', 'GitHub.cli', '--exact', '--source', 'winget', '--scope', 'user']));
    else if (detect('brew')) attempt('Install GitHub CLI', () => run('brew', ['install', 'gh']));
    else console.warn('GitHub CLI needs a manual install on this machine: https://cli.github.com/');
    console.log('When gh is available, sign in if needed with gh auth login.');
  }
  if (errors.length) {
    console.error('These steps did not complete: ' + errors.join(', ') + '. Rerun --tools-only --tools ' + selected.join(',') + ' after resolving them.');
    process.exitCode = 1;
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help')) {
    console.log('Run without arguments for a terminal menu. Options: --yes, --skills-only, --tools-only, --dry-run, --open-t3, --targets LIST, --tools LIST, --packs LIST, --editors LIST, --windows-features LIST, --home PATH.');
    return;
  }
  let {flags, skillArgs, tools, editors, features, packs: selectedPacks} = parse(args);
  if (!args.length && (!process.stdin.isTTY || !process.stdout.isTTY)) throw new Error('No interactive terminal. Pass --yes for defaults or explicit options.');
  if (!args.length) {
    const rl = createInterface({input: process.stdin, output: process.stdout});
    let plan;
    try { plan = await chooseInstall(q => rl.question(q)); } finally { rl.close(); }
    if (!plan.approved) { console.log('Cancelled. No changes made.'); return; }
    if (plan.targets.length) skillArgs = ['--targets', plan.targets.join(',')];
    else flags.add('--tools-only');
    ({tools, editors, features, packs: selectedPacks} = plan);
  }
  if (!flags.has('--tools-only')) run(process.execPath, [join(root, 'scripts', 'install-skills.mjs'), ...skillArgs]);
  const core = tools.filter(x => !agentCliNames.includes(x) && (x !== 'gh' || !selectedPacks.includes('git-cloud-android')));
  for (const name of tools.filter(x => agentCliNames.includes(x))) {
    try { await installAgentCli(name, {dryRun: flags.has('--dry-run'), has: detect}); }
    catch (e) { console.error('Install ' + name + ': ' + e.message); process.exitCode = 1; }
  }
  if (core.length) bootstrap(flags, core);
  if (!installWindowsFeatures(features, {platform: process.platform, dryRun: flags.has('--dry-run'), run})) process.exitCode = 1;
  installPacks(selectedPacks, {
    platform: process.platform, has: detect, run, npmInstall: install,
    dryRun: flags.has('--dry-run'), root: process.getuid?.() === 0,
  });
  if (editors.length) {
    console.log('Selected editor guides: ' + editors.join(', ') + '. No editor permissions or MCP settings were changed.');
    console.log('Follow the matching section in instructions/optional-editor-connections.md.');
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(e => { console.error(e.message); process.exitCode = 1; });
}
