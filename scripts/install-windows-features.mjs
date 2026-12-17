export const featureNames = ['wsl', 'openssh-client'];

const requireAdmin = [
  "$ErrorActionPreference = 'Stop'",
  '$id = [Security.Principal.WindowsIdentity]::GetCurrent()',
  '$principal = [Security.Principal.WindowsPrincipal]::new($id)',
  "if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) { throw 'Open PowerShell as Administrator and rerun only the Windows features you picked.' }",
].join('; ');

const commands = {
  wsl: 'wsl.exe --install --no-distribution',
  'openssh-client': 'Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0',
};

const steps = {
  wsl: [
    'wsl.exe --install --no-distribution',
    "if ($LASTEXITCODE -eq 3010) { Write-Output 'Restart Windows to finish WSL.' } elseif ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }",
  ].join('; '),
  'openssh-client': [
    "$name = 'OpenSSH.Client~~~~0.0.1.0'",
    "$state = (Get-WindowsCapability -Online -Name $name).State",
    "if ($state -eq 'Installed') { Write-Output 'Preserving installed Windows OpenSSH Client.' } elseif ($state -eq 'InstallPending') { Write-Output 'Restart Windows to finish OpenSSH Client.' } else { Add-WindowsCapability -Online -Name $name | Format-List Online, RestartNeeded }",
  ].join('; '),
};

export function installWindowsFeatures(selected, { platform, dryRun, run, log = console.log, warn = console.warn }) {
  if (!selected.length) return true;
  if (platform !== 'win32') throw new Error('Windows features can only be enabled on Windows.');
  if (selected.some(name => !featureNames.includes(name))) throw new Error('Unknown Windows feature.');
  let ok = true;
  for (const name of selected) {
    if (dryRun) {
      log('Would run as Administrator: ' + commands[name] + '. No restart is initiated by Agent Setup.');
      continue;
    }
    try {
      run('powershell.exe', ['-NoProfile','-NonInteractive','-Command', requireAdmin + '; ' + steps[name]]);
    } catch (e) {
      warn('Could not enable ' + name + ': ' + e.message);
      ok = false;
    }
  }
  if (!ok) warn('To retry only Windows features, open PowerShell as Administrator and run: .\\install.ps1 --tools-only --tools none --windows-features ' + selected.join(','));
  return ok;
}
