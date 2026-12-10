// Without a Developer ID certificate, give the app an ad-hoc signature.
// Apple Silicon Macs refuse to run an app whose signature is broken, and
// packaging changes the Electron bundle, so it has to be re-signed.
const { execSync } = require('child_process');
const path = require('path');

exports.default = async function afterPack(ctx) {
  if (ctx.electronPlatformName !== 'darwin') return;
  if (process.env.CSC_LINK || process.env.CSC_NAME) return; // real signing follows
  const app = path.join(ctx.appOutDir, `${ctx.packager.appInfo.productFilename}.app`);
  execSync(`codesign --force --deep --sign - "${app}"`, { stdio: 'inherit' });
};
