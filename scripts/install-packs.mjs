const native = (label, bins, win, brew, apt, guide, cask = false) => ({label, bins, win, brew, apt, guide, cask});
const js = (label, bins, npm) => ({label, bins, npm});
const platform = (label, bins, guide) => ({label, bins, guide});

export const packs = {
  'git-cloud-android': [
    native('Git', ['git'], 'Git.Git', 'git', ['git'], 'https://git-scm.com/install'),
    native('GitHub CLI', ['gh'], 'GitHub.cli', 'gh', ['gh'], 'https://cli.github.com/'),
    js('Vercel CLI', ['vercel'], 'vercel@58.5.1'),
    js('Netlify CLI', ['netlify'], 'netlify-cli@27.0.3'),
    js('Firebase CLI', ['firebase'], 'firebase-tools@15.26.0'),
    js('Clerk CLI', ['clerk'], 'clerk@4.1.0'),
    js('Convex CLI', ['convex'], 'convex@1.43.0'),
    native('Android Platform Tools', ['adb','fastboot'], 'Google.PlatformTools', 'android-platform-tools', ['adb','fastboot'], 'https://developer.android.com/tools/releases/platform-tools', true),
  ],
  'runtimes': [
    platform('Node.js + npm + npx', ['node','npm','npx'], 'https://nodejs.org/en/download'),
    js('pnpm', ['pnpm'], 'pnpm@10.26.0'),
    native('Bun + bunx', ['bun','bunx'], 'Oven-sh.Bun', 'oven-sh/bun/bun', [], 'https://bun.sh/docs/installation'),
    native('Python + pip', ['python','pip'], 'Python.Python.3.13', 'python', ['python3','python3-pip'], 'https://www.python.org/downloads/'),
    native('uv + uvx', ['uv','uvx'], 'astral-sh.uv', 'uv', [], 'https://docs.astral.sh/uv/getting-started/installation/'),
    native('.NET SDK', ['dotnet'], 'Microsoft.DotNet.SDK.10', 'dotnet-sdk', [], 'https://dotnet.microsoft.com/download', true),
    native('Zig', ['zig'], 'zig.zig', 'zig', [], 'https://ziglang.org/learn/getting-started/'),
    platform('WinGet (Windows only)', ['winget'], 'https://learn.microsoft.com/windows/package-manager/winget/'),
  ],
  'game-utilities': [
    platform('Rojo', ['rojo'], 'https://rojo.space/docs/v7/getting-started/installation/'),
    platform('Aftman (archived; only for projects that use it)', ['aftman'], 'https://github.com/LPGhatguy/aftman/releases'),
    js('Roblox Creator Skills CLI', ['rcs'], '@jstn-sdk/rcs@0.2.0'),
    native('ripgrep', ['rg'], 'BurntSushi.ripgrep.MSVC', 'ripgrep', ['ripgrep'], 'https://github.com/BurntSushi/ripgrep#installation'),
    native('fzf', ['fzf'], 'junegunn.fzf', 'fzf', ['fzf'], 'https://github.com/junegunn/fzf#installation'),
    native('jq', ['jq'], 'jqlang.jq', 'jq', ['jq'], 'https://jqlang.org/download/'),
    native('curl', ['curl'], 'cURL.cURL', 'curl', ['curl'], 'https://curl.se/download.html'),
    native('OpenSSH client', ['ssh','scp'], null, null, ['openssh-client'], 'https://learn.microsoft.com/windows-server/administration/openssh/openssh_install_firstuse'),
    native('FFmpeg', ['ffmpeg','ffprobe'], 'Gyan.FFmpeg', 'ffmpeg', ['ffmpeg'], 'https://ffmpeg.org/download.html'),
    native('tar', ['tar'], null, 'gnu-tar', ['tar'], 'https://www.gnu.org/software/tar/'),
    native('PowerShell 7', ['pwsh'], 'Microsoft.PowerShell', 'powershell', [], 'https://learn.microsoft.com/powershell/scripting/install/installing-powershell', true),
  ],
};

export function packPlan(selected, {platform, has, scope = 'preview'}) {
  const items = [];
  for (const pack of selected) for (const spec of packs[pack]) {
    if (spec.label.endsWith('(Windows only)') && platform !== 'win32') continue;
    const bins = spec.bins.flatMap(bin => platform !== 'win32' && ['python','pip'].includes(bin) ? [bin + '3'] : [bin]);
    const missing = bins.filter(bin => !has(bin));
    if (!missing.length) {
      items.push({...spec, state: 'keep'});
    } else if (spec.npm) {
      items.push({...spec, state: 'npm'});
    } else if (platform === 'win32' && spec.win && has('winget')) {
      items.push({...spec, state: 'native', command:'winget', args:['install','--id',spec.win,'--exact','--source','winget']});
    } else if (platform !== 'win32' && spec.brew && has('brew') && (platform === 'darwin' || !spec.cask)) {
      items.push({...spec, state:'native', command:'brew', args:['install',...(spec.cask ? ['--cask'] : []),spec.brew]});
    } else if (platform === 'linux' && spec.apt?.length && has('apt-get') && scope === 'root') {
      items.push({...spec, state:'native', command:'apt-get', args:['install','-y',...spec.apt]});
    } else {
      items.push({...spec, state:'manual', aptHint: platform === 'linux' && spec.apt?.length && has('apt-get') ? 'sudo apt-get install ' + spec.apt.join(' ') : null});
    }
  }
  return items;
}

export function installPacks(selected, {platform, has, run, npmInstall, dryRun, root, log = console.log, warn = console.warn}) {
  if (!selected.length) return;
  const failed = [], manual = [];
  for (const item of packPlan(selected, {platform, has, scope: root ? 'root' : 'preview'})) {
    if (item.state === 'keep') { log('Keep ' + item.label + ' (already installed).'); continue; }
    if (item.state === 'manual') {
      manual.push(item.label);
      warn('Manual setup: ' + item.label + ' — ' + (item.aptHint ? item.aptHint + ' — ' : '') + item.guide);
      continue;
    }
    if (dryRun) {
      log('Would install ' + item.label + ' with ' + (item.npm ?? [item.command, ...item.args].join(' ')) + '.');
      continue;
    }
    try {
      if (item.state === 'npm') npmInstall(item.npm);
      else run(item.command, item.args);
      log('Installed ' + item.label + '; reopen your terminal if it is not on PATH yet.');
    } catch (e) {
      failed.push(item.label);
      warn('Could not install ' + item.label + ': ' + e.message + (item.guide ? ' — ' + item.guide : ''));
    }
  }
  if (manual.length) warn('Still needs manual setup: ' + manual.join(', ') + '.');
  if (failed.length) throw new Error('Pack installs failed: ' + failed.join(', '));
}
