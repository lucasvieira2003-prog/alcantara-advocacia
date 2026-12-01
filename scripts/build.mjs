import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

// Keep the root deployable for the existing Cloudflare Pages configuration.
// The same generated assets are copied to dist for projects using a build output.
await build({ entryPoints: ['src/carousel.tsx'], bundle: true, minify: true,
  format: 'esm', target: ['es2020'], outfile: 'assets/carousel.js',
  define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'eof' });
execFileSync(process.execPath, ['node_modules/@tailwindcss/cli/dist/index.mjs', '-i', 'src/tailwind.css', '-o', 'assets/carousel.css', '--minify'], { stdio: 'inherit' });
let html = await readFile('index.html', 'utf8');
for (const file of ['main.js', 'styles.css', 'carousel.js', 'carousel.css']) {
  const hash = createHash('sha256').update(await readFile('assets/' + file)).digest('hex').slice(0, 10);
  const pattern = new RegExp('\\./assets/' + file.replace('.', '\\.') + '(?:\\?v=[a-z0-9]+)?', 'g');
  html = html.replace(pattern, './assets/' + file + '?v=' + hash);
}
await writeFile('index.html', html);
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'assets', '_headers', 'robots.txt']) {
  await cp(file, 'dist/' + file, { recursive: true });
}
console.log('Alcântara Advocacia: raiz e dist/ prontos para publicação');
