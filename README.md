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

Projeto de Michaela Galbiati. As fotografias e a colagem já estavam presentes no repositório original; não há informação de licença das imagens neste repositório. Verifique permissões antes de reutilizá-las. A versão atual mantém Angular 15; uma atualização para uma versão suportada é uma etapa futura.
