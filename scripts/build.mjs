import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'assets', '_headers', 'robots.txt']) await cp(file, 'dist/' + file, { recursive: true });
await build({ entryPoints: ['src/carousel.tsx'], bundle: true, minify: true,
  format: 'esm', target: ['es2020'], outfile: 'dist/assets/carousel.js',
  define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'eof' });
execFileSync(process.execPath, ['node_modules/@tailwindcss/cli/dist/index.mjs', '-i', 'src/tailwind.css', '-o', 'dist/assets/carousel.css', '--minify'], { stdio: 'inherit' });
let html = await readFile('dist/index.html', 'utf8');
for (const file of ['main.js', 'styles.css', 'carousel.js', 'carousel.css']) {
  const hash = createHash('sha256').update(await readFile('dist/assets/' + file)).digest('hex').slice(0, 10);
  html = html.replaceAll('./assets/' + file, './assets/' + file + '?v=' + hash);
}
await writeFile('dist/index.html', html);
console.log('Alcântara Advocacia: build pronto em dist/');
