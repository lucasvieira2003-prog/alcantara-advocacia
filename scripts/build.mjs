import { cp, mkdir, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'assets', '_headers', 'robots.txt']) await cp(file, 'dist/' + file, { recursive: true });
console.log('Alcântara Advocacia: dist/ pronto para Cloudflare Pages');
