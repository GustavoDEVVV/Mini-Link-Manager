# Mini Link Manager

Aplicação Full Stack para cadastrar, listar e acessar links favoritos, com frontend em React e API REST em Flask.

---

## Descrição

O Mini Link Manager permite guardar links com título e endereço em uma lista pessoal: o usuário dá um título fácil de lembrar, cola a URL e o link aparece na lista, pronto para ser aberto em uma nova aba. A página inicial mostra quantos links já foram salvos e qual foi o último adicionado.

O projeto foi desenvolvido como exercício prático de aprendizado Full Stack, com foco na integração entre React e Flask: comunicação HTTP com a Fetch API, gerenciamento de estado no React (`useState` e `useEffect`), criação de rotas REST, validação básica dos dados recebidos e tratamento de respostas e erros HTTP e de rede.

Atualmente os dados são armazenados temporariamente em memória no servidor, sendo perdidos quando o Flask é reiniciado.

---

## Demonstração

- Repositório: https://github.com/GustavoDEVVV/Mini-Link-Manager
- Execução: local, com frontend em `http://localhost:5173` e backend em `http://127.0.0.1:5000` (veja [Como Executar](#como-executar))

O projeto ainda não possui deploy público: a URL da API está fixa no frontend apontando para o ambiente local.

---

## Tecnologias

### Front-end

- React 19
- Vite
- JavaScript (JSX)
- CSS puro
- Fetch API (comunicação com o backend)
- Google Fonts (DM Sans e Unbounded)

### Back-end

- Python
- Flask 3.1
- Flask-CORS

### Banco de Dados

- Nenhum no momento: os links ficam em uma lista em memória no servidor Flask

### Infraestrutura

- Git / GitHub
- ESLint (padronização do código do frontend)

---

## Arquitetura

```
Usuário
  ↓
Frontend (React + Vite, http://localhost:5173)
  ↓  Fetch API (JSON)
Backend (Flask, http://127.0.0.1:5000)
  ↓
Lista em memória (links)
```

O frontend nunca guarda os links por conta própria: ao carregar, busca a lista com `GET /api/links`; ao cadastrar, envia `POST /api/links` e adiciona à tela o link retornado pela API. O CORS do backend libera apenas a origem do frontend em desenvolvimento (`http://localhost:5173`) e apenas nas rotas `/api/*`.

---

## Estrutura de Pastas

```
Mini-Link-Manager/
│
├── backend/
│   ├── app.py              API Flask (rotas GET e POST /api/links)
│   └── requirements.txt    Dependências do backend (Flask e Flask-CORS)
│
├── frontend/
│   ├── index.html          Página base e fontes
│   ├── vite.config.js      Configuração do Vite com o plugin do React
│   ├── eslint.config.js    Configuração do ESLint
│   ├── package.json        Dependências e scripts do frontend
│   │
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   └── src/
│       ├── main.jsx        Ponto de entrada do React
│       ├── App.jsx         Componente principal (estado, busca e cadastro)
│       ├── App.css         Estilos da interface
│       ├── index.css       Estilos globais
│       └── assets/         Imagens e ícones do template
│
└── README.md
```

---

## Pré-requisitos

- Python 3.11+
- Node.js 18+ e npm

---

## Instalação

```bash
git clone https://github.com/GustavoDEVVV/Mini-Link-Manager.git
cd Mini-Link-Manager
```

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend

```bash
cd frontend
npm install
```

---

## Variáveis de Ambiente

O projeto não utiliza variáveis de ambiente no momento. A URL da API (`http://127.0.0.1:5000`) está fixa no código do frontend (`frontend/src/App.jsx`) e a origem liberada no CORS está fixa no backend (`backend/app.py`).

---

## Como Executar

**Backend** (em um terminal):

```bash
cd backend
venv\Scripts\activate
python app.py
```

O backend roda em `http://127.0.0.1:5000`.

**Frontend** (em outro terminal):

```bash
cd frontend
npm run dev
```

Acesse `http://localhost:5173`.

Outros scripts do frontend:

```bash
npm run build    # gera a versão de produção em frontend/dist
npm run preview  # pré-visualiza o build
npm run lint     # verifica o código com o ESLint
```

---

## Rotas da API

### `GET /api/links`

Lista os links cadastrados, na ordem em que foram adicionados.

**Response:**

```json
[
  { "title": "Meu portfólio", "url": "https://portifolio-ux-murex.vercel.app/" },
  { "title": "GitHub", "url": "https://github.com/GustavoDEVVV" }
]
```

### `POST /api/links`

Cadastra um novo link. Os campos `title` e `url` são obrigatórios.

**Request:**

```json
{
  "title": "Meu portfólio",
  "url": "https://portifolio-ux-murex.vercel.app/"
}
```

**Response:** `201` com o link cadastrado.

```json
{
  "title": "Meu portfólio",
  "url": "https://portifolio-ux-murex.vercel.app/"
}
```

**Erros:**

| Status | Resposta | Quando acontece |
| --- | --- | --- |
| `400` | `{ "error": "Invalid request" }` | Corpo da requisição vazio ou fora do formato JSON |
| `400` | `{ "error": "Missing required fields" }` | Campo `title` ou `url` ausente |

---

## Banco de Dados

Ainda não há banco de dados. Os links ficam em uma lista Python em memória (`links = []` em `backend/app.py`), com registros no formato:

```json
{ "title": "Título do link", "url": "https://exemplo.com" }
```

Consequências dessa escolha:

- Os dados são perdidos ao reiniciar o servidor Flask
- Não há IDs, edição nem exclusão de links
- Todos os visitantes compartilham a mesma lista (não há usuários)

A evolução natural é persistir em SQLite ou PostgreSQL, mantendo as mesmas rotas da API.

---

## Fluxo do Sistema

```
Usuário acessa o frontend (React)
  ↓
Frontend busca os links com GET /api/links
  ↓
Lista é exibida com contador de links salvos e último adicionado
  ↓
Usuário preenche título e URL e envia o formulário
  ↓
Frontend envia POST /api/links com os dados em JSON
  ↓
Backend valida os campos obrigatórios
  ↓
Link é guardado em memória e retornado com status 201
  ↓
Frontend adiciona o link à lista e limpa o formulário
  ↓
Clicar em um link abre o endereço em uma nova aba
```

---

## Funcionalidades

- Cadastro de links com título e URL, com validação dos campos obrigatórios no formulário e na API
- Listagem dinâmica dos links cadastrados, atualizada sem recarregar a página
- Contador de links salvos e destaque do último link adicionado na página inicial
- Seção "Como funciona" em 3 passos: dar um título, colar o endereço e guardar o link
- Links abertos em nova aba, com `rel="noreferrer"`
- Estado vazio amigável quando nenhum link foi cadastrado ainda
- Integração frontend–backend com Fetch API, tratando respostas HTTP de erro e falhas de rede
- Interface responsiva com identidade visual própria (fontes DM Sans e Unbounded)

---

## Roadmap

- [ ] Persistência em banco de dados (SQLite ou PostgreSQL)
- [ ] Excluir e editar links cadastrados
- [ ] Busca e ordenação da lista
- [ ] Feedback visual de sucesso e erro na interface (hoje os erros vão apenas para o console)
- [ ] Validação do formato da URL também no backend
- [ ] URL da API configurável por variável de ambiente (`VITE_API_URL`) e deploy público
- [ ] Testes automatizados (frontend e backend)

---

## Segurança

- CORS restrito à origem do frontend em desenvolvimento (`http://localhost:5173`) e às rotas `/api/*`
- Links externos abertos com `target="_blank"` e `rel="noreferrer"`
- API rejeita requisições sem JSON válido ou sem os campos obrigatórios, respondendo `400`
- A API ainda não possui autenticação nem validação do formato da URL no backend — pontos necessários antes de um deploy público
- O servidor Flask roda com `debug=True`, adequado apenas para desenvolvimento local

---

## Deploy

O projeto ainda não está publicado. Para colocar no ar, os passos necessários são:

| Camada | Serviço sugerido |
| --- | --- |
| Frontend | Vercel (build do Vite) |
| Backend | Render ou serviço equivalente para Flask |
| Banco de Dados | PostgreSQL (após a etapa de persistência do Roadmap) |

Antes do deploy é preciso tornar a URL da API configurável no frontend, liberar a origem do site publicado no CORS do backend, desativar o modo debug do Flask e persistir os dados fora da memória do servidor.

---

## Convenção de Commits

Este projeto segue o padrão Conventional Commits:

```
feat:     nova funcionalidade
fix:      correção de bug
refactor: alteração de código sem mudança de comportamento
style:    ajustes visuais/formatação
docs:     documentação
chore:    tarefas de manutenção/configuração
```

Exemplo:

```
feat: adiciona cadastro de links com título e URL
fix: melhora definição de erro HTTP ou de rede no handleSubmit
docs: atualiza README com a estrutura do projeto
```

---

## Autor

**Gustavo Domingues**

- GitHub: https://github.com/GustavoDEVVV
- Instagram: https://www.instagram.com/gusta_dev0
- LinkedIn: https://www.linkedin.com/in/gustavo-domingues-da-silva-47bbb221b
- Portfólio: https://portifolio-ux-murex.vercel.app/
