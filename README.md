# Painel de Funcionários

Aplicação web para consulta e gerenciamento de funcionários, desenvolvida como desafio técnico para a vaga de estágio. Os dados vêm da API pública [DummyJSON](https://dummyjson.com/users).

## Telas

| Login | Dashboard |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Listagem com filtros | Detalhes do usuário |
|---|---|
| ![Filtros](docs/screenshots/filtros.png) | ![Detalhes](docs/screenshots/detalhes.png) |

| Estatísticas | Erro na API |
|---|---|
| ![Gráficos](docs/screenshots/graficos.png) | ![Erro](docs/screenshots/erro.png) |

| Mobile: Dashboard | Mobile: listagem em cards |
|---|---|
| <img src="docs/screenshots/mobile.png" alt="Dashboard no celular" width="300" /> | <img src="docs/screenshots/mobile-tabela.png" alt="Listagem no celular" width="300" /> |

## Funcionalidades

- **Login:** valida se e-mail e senha foram preenchidos e redireciona para o Dashboard. Não há autenticação real, como o desafio pede.
- **Indicadores:** total de usuários, homens, mulheres, média de idade, usuário mais velho e mais novo.
- **Listagem:** tabela com foto, nome, username, e-mail, telefone, empresa, cargo, cidade, estado, sexo e idade, com **paginação de 30 por página**.
- **Pesquisa:** por nome, sobrenome, e-mail ou empresa, sem recarregar a página. Ignora acentos e maiúsculas.
- **Filtros:** sexo, faixa de idade, empresa e estado, que podem ser usados ao mesmo tempo.
- **Ordenação:** por nome, idade, empresa ou cidade, em ordem crescente ou decrescente.
- **Detalhes:** dados pessoais, contato, endereço, empresa e dados bancários, com o cartão mascarado (só os 4 últimos dígitos aparecem).
- **Estatísticas:** gráficos de usuários por sexo, usuários por empresa e média de idade por sexo.
- **Responsividade:** desktop, tablet e mobile.
- **Tratamento de erros:** mensagem amigável quando a API está indisponível, com o botão "Tentar novamente".

## Tecnologias

| Tecnologia | Para quê |
|---|---|
| **React 19 + TypeScript** | Interface e tipagem estática |
| **Vite** | Servidor de desenvolvimento e build |
| **TanStack Query (React Query)** | Requisições à API, cache e estados de carregamento e erro |
| **React Router** | Navegação entre as páginas |
| **nuqs** | Guardar pesquisa, filtros e ordenação na URL |
| **Chart.js + react-chartjs-2** | Gráficos |
| **lucide-react** | Ícones |
| **CSS Modules** | Estilos isolados por componente |

## Como executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) **20.19 ou superior** (ou 22.12+)
- npm (já vem com o Node)

### Passo a passo

```bash
# 1. Clonar o repositório
git clone https://github.com/carloslopes19/Teste_Tecnico.git
cd Teste_Tecnico

# 2. Instalar as dependências
npm install

# 3. Rodar em modo de desenvolvimento
npm run dev
```

Acesse **http://localhost:5173**. Na tela de login, preencha qualquer e-mail e senha.

### Outros comandos

| Comando | O que faz |
|---|---|
| `npm run build` | Checa os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Analisa o código com o ESLint |

## Estrutura de pastas

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Charts/          # Gráficos (configuração do Chart.js, card e gráficos)
│   ├── ErrorState/      # Mensagem de erro com "Tentar novamente"
│   ├── InfoSection/     # Seção de rótulo/valor da página de detalhes
│   ├── Pagination/      # Navegação entre as páginas da tabela
│   ├── Skeleton/        # Bloco de carregamento animado
│   ├── StatCard/        # Card de indicador
│   ├── UsersFilter/     # Pesquisa, filtros e ordenação
│   └── UsersTable/      # Tabela de usuários
├── hooks/               # useUsers, useUser, useUserFilters e chaves do cache
├── pages/
│   ├── Login/
│   ├── Dashboard/       # Indicadores, gráficos e listagem
│   └── UserDetail/
├── services/
│   └── api.ts           # Toda a comunicação com a API
├── types/               # Tipos do usuário e dos filtros
├── utils/               # Funções puras: estatísticas, filtros, formatação, validação
├── App.tsx              # Rotas
├── main.tsx             # Providers (React Query, Router, nuqs)
└── index.css            # Variáveis de cor e estilos globais
```

A estrutura segue a sugerida no desafio, com duas adaptações: `api.js` virou `api.ts` por causa do TypeScript, e foi criada a pasta `types/` para os tipos compartilhados.

O código está organizado em camadas, e cada uma tem uma responsabilidade só:

```
Página  →  Hook (cache, carregamento, erro)  →  Service (fetch)  →  API
   ↓
Componentes (só exibem o que recebem por props)
   ↓
utils/ (cálculos puros, sem React)
```

## Decisões técnicas

### Busca de todos os usuários com `?limit=0`
Por padrão, `GET /users` devolve só **30 de 208** usuários. Com `limit=0`, a API devolve todos. Sem isso, os indicadores e os gráficos estariam errados.

### Pesquisa, filtros e ordenação no navegador
A lista completa é baixada uma vez e filtrada no cliente por uma função pura (`utils/filterUsers.ts`). A API não permite combinar vários filtros numa chamada, e com 208 registros filtrar localmente é instantâneo, sem novas requisições e sem recarregar a página.

### Filtros e página guardados na URL (nuqs)
A pesquisa, os filtros, a ordenação e a página atual ficam na URL (por exemplo, `/dashboard?gender=female&minAge=30&sort=age&page=2`). Com isso:
- os filtros continuam depois de um F5;
- dá para compartilhar um link já filtrado;
- ao voltar da página de detalhes, os filtros e a página estão do mesmo jeito.

Valores inválidos na URL (por exemplo, `?sort=banana`) são ignorados e substituídos pelo padrão.

### Tabela com colunas agrupadas e paginação
Para a tabela ficar legível, os 11 campos pedidos foram organizados em 6 colunas, juntando o que é relacionado: foto, nome e @username; e-mail e telefone; empresa e cargo; cidade e estado. Todos os campos continuam visíveis. O sexo aparece como etiqueta colorida, com as mesmas cores dos gráficos. No celular, cada linha vira um card, em vez de uma tabela que rola para o lado.

A paginação mostra **30 funcionários por página** e é aplicada depois da filtragem e da ordenação (filtrar → ordenar → paginar). Ordenar por idade, por exemplo, ordena todos os 208, e não só os 30 da página. Qualquer mudança de filtro volta para a página 1, e uma página inválida na URL (por exemplo, `?page=99`) é corrigida para a última página que existe.

### Cache com React Query
- A lista é buscada uma vez e compartilhada entre indicadores, gráficos e tabela, sem requisições duplicadas.
- Os dados ficam em cache por 5 minutos (`staleTime`).
- **A página de detalhes abre na hora:** o hook `useUser` procura o usuário na lista que já está em cache (`initialData`). Só faz uma requisição nova quando o link é aberto direto.
- Em caso de erro, tenta mais uma vez. Num **404** (usuário inexistente) não tenta de novo, porque não adiantaria.

### Tratamento de erros
O `fetch` não gera erro sozinho em respostas 404 ou 500, então o `services/api.ts` confere `response.ok` e lança um `ApiError` com o status HTTP. Isso permite mostrar mensagens diferentes:
- **API fora do ar:** "Não foi possível carregar os dados. Tente novamente mais tarde." com o botão "Tentar novamente";
- **Usuário inexistente** (`/users/9999` ou `/users/abc`): "Usuário não encontrado", sem o botão de tentar de novo.

### Estilos com CSS Modules, sem biblioteca de componentes
Os componentes foram escritos do zero, com CSS Modules e variáveis CSS no `index.css`. Cada classe fica isolada no seu componente, e o layout é **mobile first**: o estilo base é o do celular, e as media queries adicionam colunas conforme a tela cresce. Os filtros usam `<select>` e `<input>` nativos, que no celular abrem o seletor do próprio sistema.

### Gráfico de empresas mostra as 10 maiores
A API tem **135 empresas diferentes**, e 81 delas têm só um funcionário. Um gráfico com 135 barras seria ilegível, então ele mostra as **10 empresas com mais funcionários**, em barras horizontais para que os nomes fiquem legíveis.

### Indicadores e gráficos consideram todos os usuários
Os cards e os gráficos mostram o panorama geral dos 208 funcionários. Os filtros afetam só a tabela, que mostra, por exemplo, "Mostrando 1–30 de 48 funcionários".

### Dados bancários: campo "Banco"
A API **não informa o nome do banco**: o objeto `bank` traz `cardType`, `cardNumber`, `cardExpire`, `currency` e `iban`. O campo "Banco" exibe a bandeira do cartão (`cardType`, por exemplo Visa ou Mastercard). O número do cartão nunca aparece completo, só os 4 últimos dígitos: `•••• •••• •••• 5044`.

### Data de nascimento formatada manualmente
A API envia datas como `"1996-5-30"`, sem zero à esquerda. Esse formato não é ISO e o `new Date()` pode interpretá-lo de forma diferente em cada navegador (no Safari, pode dar data inválida). Por isso, a data é convertida para `30/05/1996` com manipulação de texto.

### Carregamento sob demanda das páginas
O Dashboard e a página de detalhes são carregados com `React.lazy`. O Chart.js, que é a biblioteca mais pesada, só é baixado ao entrar no Dashboard, e a tela de login abre mais rápido.

### Acessibilidade
- Labels ligados aos campos do login e dos filtros, e mensagens de erro da API anunciadas por leitores de tela (`role="alert"`);
- Linhas da tabela acessíveis por teclado (Tab + Enter), e página atual da paginação indicada com `aria-current`;
- Gráficos com descrição textual (`aria-label`) dos dados;
- Skeletons com aviso de "Carregando" para leitores de tela;
- Animações desligadas para quem ativou "reduzir movimento" no sistema.

### Commits
O histórico segue o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `chore:`...), com um commit por etapa do desenvolvimento.

## Possíveis melhorias

- Testes automatizados (Vitest + Testing Library) para as funções de `utils/` e para os componentes;
- Proteger as rotas do Dashboard e dos detalhes com um login simulado guardado na sessão;
- Paginação no servidor (`limit`/`skip` da API), caso o volume de dados cresça muito;
- Tema escuro.