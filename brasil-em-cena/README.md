# Brasil em Cena

brasil-em-cena/
├── backend/    API Node + Express (dados em memória por enquanto)
└── frontend/   React + Vite + React Router

## Rodar (dois terminais abertos ao mesmo tempo)

Terminal 1 - API:
  cd backend
  npm install
  npm start            -> http://localhost:3000

Terminal 2 - Site:
  cd frontend
  npm install
  npm run dev          -> http://localhost:5173

## Estrutura do front (frontend/src)
  main.jsx             ponto de entrada (BrowserRouter)
  App.jsx              rotas
  index.css            estilos globais (cores, cards, formulários)
  components/          Navbar, Footer, FilmeCard, EixoCard, Mensagem
  pages/               Home, Filmes, FilmeDetalhe, Eixos, Sugerir, Login, Cadastro
  services/api.js      funções que chamam a API

## Rotas do site
  /               início
  /filmes         catálogo (busca + filtro por eixo; aceita ?eixo=regional)
  /filmes/:slug   detalhes do filme
  /eixos          lista dos cinco eixos
  /sugerir        formulário de sugestão (usa POST /api/sugestoes)
  /login          formulário (ainda sem API)
  /cadastro       formulário (ainda sem API)

## Pendências
- Escrever os textos dos filmes (campos "ESCREVER" em backend/server.js)
- Revisar o eixo de cada filme
- Login e cadastro na API (bcrypt + jsonwebtoken)
- Conectar a API ao banco de dados (SQL do esqueleto já enviado)
- Adicionar mais filmes (meta: 3 a 5 por eixo)
