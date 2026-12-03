# UniAcesso

Aplicação full stack de cadastro e login: Node.js + Express + MySQL (back-end) e React + TypeScript (front-end).

## Requisitos
- Node.js 24
- MySQL 8

## Como rodar

### 1. Banco de dados
Execute o arquivo `backend/database.sql` no MySQL (por exemplo, no MySQL Workbench).

### 2. Back-end
    cd backend
    copy .env.example .env
    npm install
    npm run dev

Sobe em http://localhost:3000.

### 3. Front-end
    cd frontend
    npm install
    npm run dev

Abre em http://localhost:5173.

## Rotas da API
- `POST /usuarios`: cadastro
- `POST /auth/login`: login (devolve o token JWT)
- `GET /usuarios`: lista de usuários (exige token)
- `GET /usuarios/:id`, `PUT /usuarios/:id`, `DELETE /usuarios/:id`

## Autor
Pedro Henrique