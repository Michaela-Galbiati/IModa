# IModa — Guia editorial de moda

Aplicação web de inspiração de moda. Explore referências femininas, masculinas e infantis, organizadas nas quatro estações do ano, e descubra dicas de estilo interativas. Projeto front-end de portfólio, sem e-commerce, autenticação ou API.

## Funcionalidades

- Página inicial editorial com navegação para as três coleções.
- Galerias responsivas de primavera, verão, outono e inverno, com imagens locais.
- Dicas sazonais expansíveis e independentes, com estado acessível via teclado e leitor de tela.
- Rotas dedicadas, indicação de página ativa e redirecionamento de URLs desconhecidas.

## Tecnologias e arquitetura

Angular 15, TypeScript 4.9, HTML, CSS, Angular Router e Jasmine/Karma. O componente reutilizável `LookbookComponent` concentra a renderização das galerias; cada coleção fornece suas fotografias locais. O guia sazonal usa estado local do componente, sem dependências de rede.

## Executar localmente

O projeto preserva a versão original do Angular; utilize Node.js 18 (compatível com o Angular 15) e npm.

```bash
npm ci
npm start
```

Abra `http://localhost:4200`.

| Comando | Finalidade |
| --- | --- |
| `npm run build` | Gera a versão de produção em `dist/imoda` |
| `npm test -- --watch=false --browsers=ChromeHeadless` | Executa testes unitários e de navegação (Chrome instalado) |

## Publicação

Hospede os arquivos gerados em `dist/imoda` em um servidor estático com fallback para `index.html`, necessário para acessar diretamente as rotas Angular. Não é necessário configurar variáveis de ambiente.

## Escopo e autoria

Projeto de Michaela Galbiati. As fotografias antigas permanecem no histórico; a nova edição publica somente os moodboards autorais gerados por IA e os pequenos ícones sazonais existentes. A versão atual mantém Angular 15; uma atualização para uma versão suportada é uma etapa futura.

### Experiência editorial ampliada

- `/feminino`, `/masculino`, `/infantil`: galerias originais e acesso aos 12 lookbooks sazonais.
- `/:collection/:season`: página de estação com referências, guia prático e navegação para outras estações. Identificadores: `feminino`, `masculino`, `infantil` e `primavera`, `verao`, `outono`, `inverno`.
- `/look/:id`: detalhe de cada referência com navegação anterior/próxima, dicas e favoritos. Exemplo: `/look/feminino-primavera-1`.
- `/explorar`: busca insensível a acentos, filtros combináveis e parâmetros de URL (`q`, `colecao`, `estacao`) que podem ser compartilhados.
- `/favoritos`: coleção pessoal, persistida no mesmo navegador com armazenamento local (sem cadastro, analytics ou backend; funciona em memória se o armazenamento estiver indisponível).
- `/guia`: orientação editorial para aproveitar as referências das quatro estações.
- `catalog.ts` centraliza os identificadores e os caminhos já usados pelas galerias, evitando listas duplicadas. As sugestões editoriais são gerais, não identificações de marcas/peças.
- Rotas inválidas de look/estação exibem mensagem e caminho de recuperação. A configuração Vercel mantém o fallback SPA para acesso direto/recarregamento de rotas.


## The Season Edit
Quatro edições independentes em /estacoes/primavera, /estacoes/verao, /estacoes/outono e /estacoes/inverno, com paletas, materiais, atelier de ocasiões e navegação para os três lookbooks. Os 116 identificadores continuam válidos e seus favoritos são preservados; são 116 ideias de combinação inspiradas em 36 novos moodboards de campanha, gerados por IA, sem alegação de fotografia real ou venda de roupa. Os arquivos antigos permanecem no histórico do projeto, mas não são publicados pela configuração de assets atual. As imagens conceituais estão em src/assets/campaigns.
