# Frontend - CRUD de Produtos

Aplicacao React (Vite + TypeScript) com:

- Menu de navegacao (`Produtos` e `Sobre`)
- CRUD de produtos consumindo o backend existente
- Testes E2E com Cypress cobrindo criacao, edicao, exclusao e navegacao

## Requisitos

- Node.js 18+
- npm

## Como executar

1. Suba o backend (na pasta `Backend`):

```bash
npm install
npm run dev
```

O backend ficara em `http://localhost:3000`.

2. Em outro terminal, suba o frontend (na pasta `Frontend`):

```bash
npm install
npm run dev
```

Frontend em `http://localhost:5173`.

Observacao: o frontend usa proxy do Vite (`/api`) para chamar o backend sem precisar alterar CORS no backend.

## Scripts do frontend

- `npm run dev`: executa ambiente de desenvolvimento
- `npm run build`: gera build de producao
- `npm run lint`: executa lint
- `npm run cy:open`: abre interface do Cypress
- `npm run cy:run` ou `npm run test:e2e`: executa testes E2E em modo headless

## Data Test IDs principais

- `create-product-button`
- `product-row`
- `edit-product-button`
- `delete-product-button`
- `product-name-input`
- `product-price-input`
- `product-category-input`
- `save-product-button`
- `cancel-product-button`
- `menu-products`
- `menu-about`

## Testes E2E implementados

Arquivo: `../Testes/e2e/products.cy.js`

- RT1 - Criacao de produto
- RT2 - Edicao de produto
- RT3 - Exclusao de produto
- RT4 - Navegacao pelo menu (`Produtos` e `Sobre`)
