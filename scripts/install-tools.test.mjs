import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { agentCliAsset, installAgentCli } from './install-agent-cli.mjs';
import { installWindowsFeatures } from './install-windows-features.mjs';
import { packPlan, installPacks } from './install-packs.mjs';
import { chooseInstall, parse, presetWithProviders, writeT3Preset } from './install.mjs';

const sample={providers:['codex','claudeAgent','opencode','antigravity'],server:{defaultModelSelection:{instanceId:'codex',model:'gpt-5.5',options:{}}},client:{showSkillsInSlashMenu:true}};
test('offline preview stays dry and isolated skills mode is accepted',()=>{
  assert.deepEqual(parse(['--dry-run','--targets','codex']).skillArgs,['--dry-run','--targets','codex']);
  assert.deepEqual(parse(['--skills-only','--home','fixture']).skillArgs,['--home','fixture']);
  assert.throws(()=>parse(['--home','fixture']));
  assert.throws(()=>parse(['--tools-only','--skills-only']));
});
test('fresh T3 settings enable only detected local providers',()=>{
 const x=presetWithProviders(sample,new Set(['opencode','claudeAgent']));
 assert.deepEqual(x.settings,{providerInstances:{claudeAgent:{driver:'claudeAgent',enabled:true},opencode:{driver:'opencode',enabled:true}}});
 assert.deepEqual(x.client,{showSkillsInSlashMenu:true});
 assert.equal(presetWithProviders(sample,new Set(['codex'])).settings.defaultModelSelection.model,'gpt-5.5');
});
test('rerun preserves existing T3 settings',()=>{
 const p=mkdtempSync(join(tmpdir(),'agent-setup-t3-check-'));
 try {
  assert.equal(writeT3Preset(p,sample,new Set(['opencode'])),true);
  const first=readFileSync(join(p,'userdata','settings.json'),'utf8');
  assert.equal(writeT3Preset(p,sample,new Set(['codex'])),false);
  assert.equal(readFileSync(join(p,'userdata','settings.json'),'utf8'),first);
 } finally {
  assert.equal(dirname(p),tmpdir());
  assert.match(p,/agent-setup-t3-check-[^\\/]+$/);
  rmSync(p,{recursive:true,force:true});
 }
});

test('terminal menu selects clients and tools independently and defaults to no changes on decline', async () => {
  const entries = ['1,3', '2,5', '1,3', '2', ''];
  const p = await chooseInstall(async () => entries.shift(), () => {}, 'linux');
  assert.deepEqual(p, { targets: ['codex','opencode'], tools: ['ctx7','gh'], packs: ['git-cloud-android','game-utilities'], editors: ['godot'], features: [], approved: false });
  const yes = ['none','none','none','all','y'];
  const q = await chooseInstall(async () => yes.shift(), () => {}, 'linux');
  assert.deepEqual(q, { targets: [], tools: [], packs: [], editors: ['roblox','godot'], features: [], approved: true });
});
test('noninteractive selections isolate selected tools', () => {
  assert.deepEqual(parse(['--tools-only','--tools','gh','--dry-run']).tools, ['gh']);
  assert.deepEqual(parse(['--tools','none']).tools, []);
  assert.deepEqual(parse(['--skills-only','--editors','roblox']).editors, ['roblox']);
  assert.throws(() => parse(['--tools','made-up']));
  assert.throws(() => parse(['--tools','gh','--open-t3']));
});

test('optional packs preserve detected tools and plan platform-tools once', () => {
  const has = x => ['git','gh','winget','adb'].includes(x);
  const p = packPlan(['git-cloud-android'], { platform: 'win32', has });
  assert.equal(p.find(x => x.label === 'Git').state, 'keep');
  const android = p.filter(x => x.label === 'Android Platform Tools');
  assert.equal(android.length, 1);
  assert.deepEqual(android[0].args, ['install','--id','Google.PlatformTools','--exact','--source','winget']);
  assert.deepEqual(parse(['--tools-only','--tools','none','--packs','runtimes']).packs, ['runtimes']);
});
test('pack dry run never installs software or changes system features', () => {
  const build = [];
  installPacks(['game-utilities'], { platform:'linux', has: x => x === 'apt-get', root:false, dryRun:true,
    npmInstall: () => assert.fail(), run: () => assert.fail(), log:x=>build.push(x), warn:x=>build.push(x) });
  assert.ok(build.some(x=>x.includes('ffmpeg')));
  assert.ok(!build.some(x=>x.includes('WSL')));
});

test('Windows features need explicit opt in even with --yes', async () => {
  assert.deepEqual(parse(['--yes'], 'win32').features, []);
  assert.throws(() => parse(['--windows-features','wsl'], 'linux'));
  const args = ['--tools-only','--tools','none','--windows-features','wsl,openssh-client'];
  const selected = parse(args, 'win32').features;
  assert.deepEqual(selected, ['wsl','openssh-client']);
  const calls = [], lines = [];
  assert.equal(installWindowsFeatures(selected, {platform:'win32', dryRun:true, run:()=>assert.fail(), log:x=>lines.push(x)}), true);
  assert.ok(lines.some(x=>x.includes('wsl.exe --install --no-distribution')));
  assert.equal(installWindowsFeatures(selected, {platform:'win32', dryRun:false, run:(c,a)=>calls.push([c,a])}), true);
  assert.equal(calls.length, 2);
  assert.ok(calls.every(([command,args]) => command === 'powershell.exe' && args.at(-1).includes('WindowsBuiltInRole')));
  const answers = ['none','none','none','none','','y'];
  const plan = await chooseInstall(async () => answers.shift(), () => {}, 'win32');
  assert.deepEqual(plan.features, []);
});

test('RTK and Tokless are default tools but not part of a skills-only install', ()=>{
  assert.ok(parse(['--yes']).tools.includes('rtk'));
  assert.ok(parse(['--yes']).tools.includes('tokless'));
  assert.deepEqual(parse(['--skills-only']).tools, []);
  assert.match(agentCliAsset('rtk','linux','x64').asset, /^rtk-oss-/);
  assert.ok(agentCliAsset('tokless','win32','x64').url.endsWith('.exe'));
});
test('agent CLI dry run and checksum rejection do not write a binary', async ()=>{
  const home=mkdtempSync(join(tmpdir(),'agent-setup-cli-check-'));
  try {
    await installAgentCli('tokless',{platform:'linux',arch:'x64',home,dryRun:true,fetchFile:()=>assert.fail(),log:()=>{}});
    await assert.rejects(installAgentCli('tokless',{platform:'linux',arch:'x64',home,
      fetchFile: async ()=>({ok:true,arrayBuffer:async()=>new Uint8Array([1,2,3]).buffer}),log:()=>{}}), /checksum/);
    assert.throws(()=>readFileSync(join(home,'.local','bin','tokless')), {code:'ENOENT'});
  } finally {
    assert.match(home,/agent-setup-cli-check-[^\\/]+$/);
    rmSync(home,{recursive:true,force:true});
  }
});
