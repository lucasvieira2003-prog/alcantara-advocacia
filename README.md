# Alcântara Advocacia — V2

Landing page estática baseada no HTML V2 aprovado para visualização. Sem dependências de execução externas. A hero utiliza a adaptação HTML/CSS/JS dos efeitos Elias, não o componente React original.

## Cloudflare Pages

- Branch de produção: `main`
- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: raiz do repositório
- Node.js: 22 (ou versão LTS compatível)

Também é possível publicar como site estático sem build, usando a raiz como diretório de saída. O build recomendado copia apenas os arquivos públicos para `dist/`.

## Estrutura

- `index.html`: conteúdo e estrutura
- `assets/styles.css`: identidade, responsividade e animações
- `assets/main.js`: seis áreas interativas, navegação por teclado e parallax
- `assets/retrato.png`: retrato recortado da captura fornecida
- `_headers`: cabeçalhos de segurança e noindex temporário
- `scripts/build.mjs`: build sem dependências

## Antes do lançamento definitivo

Confirmar número de inscrição OAB, dados profissionais, WhatsApp e fotografia em alta resolução. Validar navegação e layout em dispositivos reais. Remover `X-Robots-Tag: noindex` de `_headers` após a revisão e autorização de indexação. Não há tags de mídia ou rastreamento instaladas nesta versão.
