# Mini Link Manager

Uma aplicação Full Stack desenvolvida para praticar a integração entre **React e Flask**, permitindo cadastrar, listar e acessar links por meio de uma API REST.

## Tecnologias utilizadas

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Python
- Flask
- Flask-CORS

## Funcionalidades

- Cadastro de links com título e URL.
- Listagem dinâmica dos links cadastrados.
- Integração entre frontend e backend utilizando Fetch API.
- Validação básica dos dados recebidos pela API.
- Tratamento de respostas HTTP.

## Estrutura do projeto

```text
mini-link-manager/
├── backend/
│   ├── app.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   └── App.css
    └── package.json
```

## Como executar

### 1. Backend

```bash
cd backend
python -m venv venv
```

Ative o ambiente virtual e instale as dependências:

```bash
pip install -r requirements.txt
```

Inicie o servidor:

```bash
python app.py
```

O backend estará disponível em `http://127.0.0.1:5000`.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## API REST

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/links` | Lista os links cadastrados |
| POST | `/api/links` | Cadastra um novo link |

## Observação

Atualmente, os dados são armazenados temporariamente em memória, sendo perdidos quando o servidor Flask é reiniciado.

## Objetivo

Projeto desenvolvido como exercício prático de aprendizado Full Stack, com foco em comunicação HTTP, APIs REST, gerenciamento de estado no React e integração com Python/Flask.
