import { cp, rm, readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

// Keep the root deployable, with an equivalent dist for Cloudflare build deployments.
await build({
  entryPoints: ['src/carousel.tsx'],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  outfile: 'assets/carousel.js',
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'eof',
});
execFileSync(process.execPath, [
  'node_modules/@tailwindcss/cli/dist/index.mjs', '-i', 'src/tailwind.css',
  '-o', 'assets/carousel.css', '--minify',
], { stdio: 'inherit' });

const pages = ['index.html', 'diagnostico/index.html', 'treinamentos/index.html'];
const versions = new Map();
for (const file of ['main.js', 'styles.css', 'carousel.js', 'carousel.css']) {
  const hash = createHash('sha256').update(await readFile('assets/' + file)).digest('hex').slice(0, 10);
  versions.set(new RegExp('/assets/' + file.replace('.', '\\.') + '(?:\\?v=[a-z0-9]+)?', 'g'), `/assets/${file}?v=${hash}`);
}

for (const page of pages) {
  let html = await readFile(page, 'utf8');
  for (const [pattern, version] of versions) html = html.replace(pattern, version);
  await writeFile(page, html);
}

await rm('dist', { recursive: true, force: true });
for (const file of ['index.html', 'diagnostico', 'treinamentos', 'assets', '_headers', 'robots.txt']) {
  await cp(file, 'dist/' + file, { recursive: true });
}

console.log('MasterMind: raiz e dist/ prontos para publicação');
