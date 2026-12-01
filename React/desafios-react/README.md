# Casa & Co. — catálogo e loja virtual

Aplicação de estudo feita com React e Vite. Reúne componentes, props, estado, formulários controlados, CRUD, filtros, rotas, acessibilidade, persistência no navegador e uma API REST em Express.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Instalação e execução

Na pasta do projeto:

```bash
npm install
npm run dev
```

O comando `npm install` instala as dependências declaradas em `package.json`. `npm run dev` inicia a API Express na porta `3001` e o Vite na porta `5173`; abra `http://localhost:5173`. O Vite encaminha as chamadas `/api` para o backend.

Para executar somente uma parte:

```bash
npm run dev:api
npm run dev:web
```

Crie uma versão pronta para publicação com `npm run build`; `npm run preview` serve localmente essa versão gerada. A API grava o catálogo em `server/data/products.json`.

## Funcionalidades

- Página inicial, catálogo, detalhes do produto, página sobre e rota 404 com React Router.
- Cadastro, edição e exclusão de produtos pela interface e pelos endpoints REST.
- Busca por nome, filtro por categoria e favoritos, ordenação por destaque, nome ou preço.
- Carrinho demonstrativo com quantidade e total; favoritos e tema escuro.
- Promoções, produtos em destaque e indicação de estoque.
- Estados de carregamento, erro e lista vazia; o cache local permite consultar o último catálogo visto se a API estiver temporariamente indisponível.
- Formulário responsivo, campos controlados, validação, mensagens de erro, labels e foco visível para teclado.

## API

| Método | Endpoint | Ação |
| --- | --- | --- |
| GET | `/api/products` | Lista produtos |
| GET | `/api/products/:id` | Consulta produto |
| POST | `/api/products` | Cadastra produto |
| PUT | `/api/products/:id` | Atualiza produto |
| DELETE | `/api/products/:id` | Exclui produto |

O servidor habilita CORS para origens locais do Vite. CORS é uma política do navegador que controla requisições entre origens diferentes (protocolo, domínio ou porta); em desenvolvimento, a aplicação usa também o proxy do Vite para encaminhar `/api` ao servidor.

## Organização

```text
server/       API Express e catálogo persistido em JSON
src/
  components/ Header, cartão e formulário de produto
  hooks/      estado e ciclo de vida do catálogo
  pages/      páginas associadas às rotas
  services/   comunicação HTTP com a API
  styles/     estilos globais e responsivos
```

## Conceitos da atividade

- **Renderização** é o React calcular e atualizar a interface a partir de props e estado.
- **Efeitos colaterais** são sincronizações com sistemas externos à renderização, como buscar dados, atualizar o título ou gravar no `localStorage`; são tratados com `useEffect`.
- **Dependências do `useEffect`** indicam quando o efeito precisa ser executado novamente. Uma lista vazia executa o efeito de montagem (com limpeza ao desmontar); uma lista com valores executa novamente quando eles mudam.
- A renderização não deve fazer requisições ou alterar armazenamento: isso evita efeitos repetidos e mantém os componentes previsíveis.

## React e Next.js

React é uma biblioteca para construir interfaces; o projeto escolhe e configura ferramentas de rotas, build e servidor conforme a necessidade. Isso oferece flexibilidade, mas exige montar essas peças. Next.js é um framework React que integra roteamento, renderização no servidor/estática e convenções de aplicação, reduzindo configuração e favorecendo páginas com requisitos de SEO ou carregamento inicial. Em contrapartida, adiciona convenções e complexidade próprias. Para esta atividade, Vite e React deixam os fundamentos do frontend explícitos, e o backend da API permanece separado.

## Primeiro commit

Depois de revisar os arquivos, o primeiro commit pode ser criado no repositório que contém o projeto:

```bash
git add React/desafios-react
git commit -m "feat: create React product catalog store"
```
