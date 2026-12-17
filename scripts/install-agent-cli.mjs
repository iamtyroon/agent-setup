import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { constants, accessSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, delimiter, join } from 'node:path';

const releases = JSON.parse(readFileSync(new URL('../instructions/agent-cli-releases.json', import.meta.url), 'utf8'));
export const agentCliNames = Object.keys(releases);

export function agentCliAsset(name, platform, arch) {
  const source = Object.hasOwn(releases, name) && releases[name];
  const asset = source?.assets[platform + '-' + arch];
  if (!asset) return null;
  return {...asset, url: 'https://github.com/' + source.repo + '/releases/download/' + source.tag + '/' + asset.asset};
}

function archiveBinary(body, name, assetName) {
  const tmp = mkdtempSync(join(tmpdir(), 'agent-setup-cli-'));
  const archive = join(tmp, assetName);
  const invoke = (args, limit) => {
    const result = spawnSync('tar', args, { maxBuffer:limit });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error('Could not read the release archive.');
    return result.stdout;
  };
  try {
    writeFileSync(archive, body, {flag:'wx'});
    const listing = invoke(['-tf', archive], 256 * 1024).toString('utf8');
    const entries = listing.split(/\r?\n/).filter(x => /^(?:\.\/)?(?:[\w.-]+\/)*(?:rtk|rtk-oss)(?:\.exe)?$/.test(x) && !x.split('/').includes('..'));
    const executable = name + (assetName.endsWith('.zip') ? '.exe' : '');
    const preferred = entries.filter(x => basename(x) === executable);
    const matches = preferred.length ? preferred : entries;
    if (matches.length !== 1) throw new Error('Could not identify one RTK binary in the release archive.');
    // Stream only the hashed release's selected member; never extract paths to disk.
    return invoke(['-xOf', archive, matches[0]], 64 * 1024 * 1024);
  } finally {
    if (existsSync(archive)) unlinkSync(archive);
    rmdirSync(tmp);
  }
}

export async function installAgentCli(name, {platform=process.platform, arch=process.arch, home=homedir(), fetchFile=fetch, log=console.log, dryRun=false, has=()=>false}={}) {
  if (!agentCliNames.includes(name)) throw new Error('Unknown agent CLI.');
  const dir = join(home, '.local', 'bin');
  const destination = join(dir, name + (platform === 'win32' ? '.exe' : ''));
  if (has(name) || existsSync(destination)) {
    if (!has(name)) accessSync(destination, constants.X_OK);
    log('Preserving existing ' + name + '.');
    if (!has(name)) log('Add ' + dir + ' to your user PATH if needed.');
    return destination;
  }
  const asset = agentCliAsset(name, platform, arch);
  if (!asset) throw new Error(name + ' has no pinned binary for ' + platform + '/' + arch + '. See https://github.com/' + releases[name].repo + '/releases');
  if (dryRun) {
    log('Would download and verify ' + asset.asset + ' to install ' + name + ' in ' + dir + '. No init command runs.');
    return destination;
  }
  const response = await fetchFile(asset.url, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error('Release download returned HTTP ' + response.status + '.');
  const body = Buffer.from(await response.arrayBuffer());
  if (body.length !== asset.size || createHash('sha256').update(body).digest('hex') !== asset.sha256) throw new Error('Release checksum did not match the pinned SHA-256.');
  const binary = /\.(?:tar\.gz|zip)$/.test(asset.asset) ? archiveBinary(body, name, asset.asset) : body;
  if (!binary.length) throw new Error('Release executable is empty.');
  mkdirSync(dir, {recursive:true});
  writeFileSync(destination, binary, {mode:0o755, flag:'wx'});
  log('Installed ' + name + ' at ' + destination + '.');
  const inPath = (process.env.PATH ?? '').split(delimiter).includes(dir);
  if (!inPath) log('Add ' + dir + ' to your user PATH if your terminal does not already find ' + name + '.');
  return destination;
}
