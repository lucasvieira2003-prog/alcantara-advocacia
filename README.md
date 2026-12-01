# Alcântara Advocacia

Site institucional com identidade verde, dourado e papel. Hero com retrato original de Frederico Alcântara; carrossel de seis áreas de atuação adaptado da referência fornecida, com seletor vertical animado e cartões fotográficos sobrepostos.

## Desenvolvimento e publicação

Requer Node.js 22 ou LTS compatível.

```sh
npm ci
npm run typecheck
npm run build
```

A configuração atual do Cloudflare Pages publica a raiz da branch `main`. Por compatibilidade, os arquivos gerados `assets/carousel.js` e `assets/carousel.css` são versionados. Rode o build e inclua os arquivos gerados e o `index.html` atualizado em cada alteração do componente.

Também é possível usar comando `npm run build` e saída `dist` no Cloudflare. O build gera a mesma página na raiz e em `dist/`, com URLs de CSS/JS versionados pelo conteúdo. Nenhuma mudança no painel é necessária para esta revisão.

## Estrutura

- `index.html`: conteúdo institucional, hero, contatos, FAQ e fallback dos serviços sem JavaScript.
- `components/ui/feature-carousel.tsx`: componente React + TypeScript com Motion e ícones Lucide, adaptado às seis áreas jurídicas.
- `lib/practice-areas.ts`: títulos, descrições, itens e imagens de cada área.
- `lib/whatsapp.tsx`: ícone de marca do WhatsApp.
- `lib/utils.ts`: `cn` com clsx e tailwind-merge.
- `components.json`: estrutura compatível com shadcn; alias `@/` na raiz, componentes em `components/ui`.
- `src/tailwind.css`: Tailwind CSS 4 e tokens do tema.
- `assets/styles.css`: estilos do site e layouts responsivos.
- `assets/main.js`: menu móvel e ano do rodapé.
- `assets/images/`: fotografias ilustrativas locais otimizadas em WebP; URLs originais em `sources.json`.
- `scripts/build.mjs`: build estático com esbuild, Tailwind e versões nos URLs dos arquivos CSS/JS.

O diretório `components/ui` mantém os componentes reutilizáveis no caminho esperado pelas referências e pelo shadcn. Não é necessário um comando adicional de configuração: React, TypeScript, Tailwind e os aliases já estão integrados.

## Carrossel

Clique nas áreas, use os controles anterior/próximo ou deslize a imagem horizontalmente em uma tela de toque. No teclado, as setas mudam a seleção; Home/End vão ao primeiro/último item. A rotação de sete segundos pausa com foco, ponteiro, interação manual, aba oculta ou seção fora da tela. Respeita a preferência por movimento reduzido. Há controle explícito de reprodução e os painéis inativos ficam fora da navegação assistiva. O conteúdo completo permanece no HTML quando JavaScript não carrega.

A hero usa a fotografia original enviada pelo cliente; as seis fotos do carrossel são ilustrativas, com temas distintos por área. Para substituir a hero, troque `assets/images/frederico-hero.webp`; para as áreas, edite os caminhos em `lib/practice-areas.ts`.

## Verificação desta revisão

Build e tipagem validados. Revisão visual em desktop e celular; larguras de 320, 390, 768, 1024 e 1440 px verificadas sem transbordamento horizontal. Menu móvel, fechamento com Escape, âncoras, seleção de áreas, navegação por teclado e FAQ conferidos no navegador.

WhatsApp e informações profissionais preservados. Os cabeçalhos de segurança e o `noindex` temporário existente permanecem em `_headers`.
