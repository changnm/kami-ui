import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync, watch } from 'node:fs';

const watching = process.argv.includes('--watch');
const tsc = ['x', 'tsc', '-p', 'tsconfig.build.json'];
const css = ['x', 'tailwindcss', '-i', 'src/styles.css', '-o', 'dist/styles.css'];
const run = (args: string[]) => {
  const r = spawnSync(process.execPath, args, { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
};
const copyCss = () => ['theme.css', 'fonts.css', 'shadcn.css'].forEach((f) => copyFileSync(`src/${f}`, `dist/${f}`));

// Khi watch thì giữ dist cũ, để app đang link không gãy giữa chừng.
if (!watching) rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
copyCss();
run(tsc);
run(watching ? css : [...css, '--minify']);

if (watching) {
  const start = (args: string[]) => spawn(process.execPath, args, { stdio: 'inherit' });
  start([...tsc, '--watch', '--preserveWatchOutput']);
  start([...css, '--watch=always']);
  watch('src', (_, file) => { if (file?.endsWith('.css')) copyCss(); });
}
