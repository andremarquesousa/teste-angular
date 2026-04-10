# Vehicle App

Aplicacao full stack para cadastro de veiculos, com API REST em Node.js e interface em Angular 16+.

## Requisitos

- Node.js 18+
- npm

## Backend (Node.js)

```bash
cd backend
npm install
npm start
```

API disponivel em `http://localhost:3000`.

### Endpoints REST

- `POST /veiculos` - cria veiculo
- `GET /veiculos` - lista veiculos
- `GET /veiculos/:id` - busca por id
- `PUT /veiculos/:id` - atualiza por id
- `DELETE /veiculos/:id` - remove por id

### Exemplo de payload (create/update)

```json
{
  "placa": "ABC1234",
  "chassi": "9BWZZZ377VT004251",
  "renavam": "12345678901",
  "modelo": "Civic",
  "marca": "Honda",
  "ano": 2020
}
```

Regras validadas na API:
- `id` nao pode ser enviado no payload
- `placa`, `chassi`, `renavam`, `modelo`, `marca` devem ser strings nao vazias
- `ano` deve ser numero inteiro valido

## Frontend (Angular 16+)

```bash
cd frontend
npm install
npm start
```

Aplicacao disponivel em `http://localhost:4200`.

## Testes (Mocha)

No backend:

```bash
cd backend
npm test
```

Cobertura implementada:
- testes de integracao para CRUD completo da API
- testes unitarios da camada de servico para `create`, `read`, `update`, `delete`