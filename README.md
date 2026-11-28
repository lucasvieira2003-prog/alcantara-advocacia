# Alcântara Advocacia — V3

Landing page estática com identidade verde e dourada, tipografia Public Sans hospedada localmente e composição responsiva. A abertura usa CSS Grid em fluxo normal, sem sobreposições entre o título, a fotografia e os botões. Sem dependências de execução externas.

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
- `assets/main.js`: menu responsivo acessível e atualização do ano; serviços e FAQ usam elementos nativos details/summary, acessíveis mesmo sem JavaScript
- `assets/retrato.png`: fotografia original preservada, com enquadramento em CSS
- `assets/fonts/`: Public Sans variável (Latin, incluindo português) e licença SIL Open Font License
- `_headers`: cabeçalhos de segurança e noindex temporário
- `scripts/build.mjs`: build sem dependências

## Antes do lançamento definitivo

Confirmar número de inscrição OAB, dados profissionais, WhatsApp e fotografia em alta resolução. Validar navegação e layout em dispositivos reais. Remover `X-Robots-Tag: noindex` de `_headers` após a revisão e autorização de indexação. Não há tags de mídia ou rastreamento instaladas nesta versão.

## Validação da revisão

- `npm run build` e `node --check assets/main.js`.
- Renderização no Chromium em desktop e em frames com 320, 390, 768 e 1024 px, sem transbordamento horizontal.
- Menu móvel: abrir, fechar, navegar e fechar com Escape.
- Serviços com expansão nativa exclusiva e perguntas frequentes acessíveis pelo teclado.
- Imagem, fonte local e destinos das âncoras verificados.
- Preservados WhatsApp, seis áreas de atuação, informações profissionais e configuração do Cloudflare.
