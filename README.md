# MasterMind Triângulo Mineiro e Alta Mogiana

Site para gestão e mentoria empresarial com Frederico Alcântara e Denise Pellizzon, treinamentos MasterMind e diagnóstico gratuito. A base visual vem da landing anterior, com tipografia editorial e a paleta verde, dourado e papel.

## Desenvolvimento

Requer Node.js 22 ou superior.

```sh
npm ci
npm run typecheck
npm run build
python3 -m http.server --directory dist 8080
```

Rotas disponíveis em `/`, `/treinamentos/` e `/diagnostico/`. Os arquivos gerados do carrossel são versionados para que a raiz também possa ser servida sem etapa de build.

- `assets/styles.css` e `assets/main.js` concentram a identidade visual e as interações das três páginas.
- `lib/diagnostic-areas.ts` reúne as 11 áreas do diagnóstico. O carrossel em `components/ui/feature-carousel.tsx` suporta seletor, navegação por teclado, toque e movimento reduzido. As áreas também aparecem em HTML na página de diagnóstico e no conteúdo alternativo da home.
- O formulário gera a mensagem no navegador e abre o WhatsApp `+55 16 99391-5946`. O visitante confirma o envio no WhatsApp. Esta versão não grava dados no site nem integra a planilha da landing de referência.
- Os retratos de Frederico e Denise foram extraídos da apresentação enviada pelo cliente. A foto maior de Frederico vem da versão anterior. A marca e os vídeos são da [página de diagnóstico de referência](https://mastermindtriangulo.com.br/elementor-9/). As demais origens de imagem estão em `assets/images/sources.json`.

## Publicação

Esta branch é a base do site MasterMind. O Cloudflare da advocacia publica a raiz da `main`. Use um projeto separado para o domínio definitivo da MasterMind, apontando para esta branch ou para um repositório dedicado. Para servir os arquivos compilados, configure `npm run build` e `dist` como diretório de saída.

O cabeçalho `noindex` está ativo para prévias. Ao conectar o domínio definitivo, determine se a produção deve ser indexada e configure o cabeçalho conforme o ambiente. Confirme o destino final do formulário e acrescente o catálogo regional, as cidades e os canais institucionais quando o cliente fornecer os dados.
