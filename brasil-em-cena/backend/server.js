const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ---------- DADOS EM MEMÓRIA (depois vêm do banco) ----------
const eixos = [
  { id: 1, slug: "agraria", nome: "Questão agrária e conflitos no campo", descricao: "Concentração de terras, conflitos rurais e relações de trabalho no campo." },
  { id: 2, slug: "urbanizacao", nome: "Urbanização, desigualdade social e problemas socioespaciais", descricao: "Crescimento urbano, segregação socioespacial e desigualdades nas cidades." },
  { id: 3, slug: "ambiente", nome: "Meio ambiente e sustentabilidade", descricao: "Preservação ambiental, impactos das atividades humanas e questões socioambientais." },
  { id: 4, slug: "regional", nome: "Desigualdades regionais e migração", descricao: "Diferenças regionais brasileiras e processos migratórios, com atenção ao sertão nordestino." },
  { id: 5, slug: "indigenas", nome: "Povos indígenas, territorialidade e diversidade cultural", descricao: "Identidade, território, cultura e diversidade dos povos brasileiros." },
];

// Os textos abaixo são MARCADORES: o grupo deve escrever o conteúdo real.
const filmes = [
  {
    id: 1, slug: "bacurau", titulo: "Bacurau", ano: 2019,
    direcao: "Kleber Mendonça Filho e Juliano Dornelles",
    eixos: ["regional"],
    sinopse: "ESCREVER",
    contexto_geografico: "ESCREVER",
    repertorio_enem: "ESCREVER",
  },
  {
    id: 2, slug: "que-horas-ela-volta", titulo: "Que Horas Ela Volta?", ano: 2015,
    direcao: "Anna Muylaert",
    eixos: ["urbanizacao", "regional"],
    sinopse: "ESCREVER",
    contexto_geografico: "ESCREVER",
    repertorio_enem: "ESCREVER",
  },
  {
    id: 3, slug: "central-do-brasil", titulo: "Central do Brasil", ano: 1998,
    direcao: "Walter Salles",
    eixos: ["regional"],
    sinopse: "ESCREVER",
    contexto_geografico: "ESCREVER",
    repertorio_enem: "ESCREVER",
  },
  {
    id: 4, slug: "o-auto-da-compadecida", titulo: "O Auto da Compadecida", ano: 2000,
    direcao: "Guel Arraes",
    eixos: ["regional"],
    sinopse: "ESCREVER",
    contexto_geografico: "ESCREVER",
    repertorio_enem: "ESCREVER",
  },
  {
    id: 5, slug: "narradores-de-jave", titulo: "Narradores de Javé", ano: 2003,
    direcao: "Eliane Caffé",
    eixos: ["ambiente"],
    sinopse: "ESCREVER",
    contexto_geografico: "ESCREVER",
    repertorio_enem: "ESCREVER",
  },
];

const sugestoes = [];

// ---------- ROTAS ----------
app.get("/", (req, res) => {
  res.json({ api: "Brasil em Cena", status: "ok" });
});

// Lista os eixos
app.get("/api/eixos", (req, res) => {
  res.json(eixos);
});

// Lista filmes. Filtros opcionais: ?q=bacurau&eixo=regional
app.get("/api/filmes", (req, res) => {
  const { q, eixo } = req.query;
  let resultado = filmes;

  if (eixo) {
    resultado = resultado.filter((f) => f.eixos.includes(eixo));
  }
  if (q) {
    const termo = q.toLowerCase();
    resultado = resultado.filter((f) => f.titulo.toLowerCase().includes(termo));
  }
  res.json(resultado);
});

// Detalhes de um filme
app.get("/api/filmes/:slug", (req, res) => {
  const filme = filmes.find((f) => f.slug === req.params.slug);
  if (!filme) return res.status(404).json({ erro: "Filme não encontrado" });
  res.json(filme);
});

// Envio de sugestão
app.post("/api/sugestoes", (req, res) => {
  const { titulo_filme, eixo, justificativa } = req.body;

  if (!titulo_filme) {
    return res.status(400).json({ erro: "O campo titulo_filme é obrigatório" });
  }
  if (eixo && !eixos.some((e) => e.slug === eixo)) {
    return res.status(400).json({ erro: "Eixo inválido" });
  }

  const nova = {
    id: sugestoes.length + 1,
    titulo_filme,
    eixo: eixo || null,
    justificativa: justificativa || "",
    status: "pendente",
  };
  sugestoes.push(nova);
  res.status(201).json(nova);
});

// Lista sugestões (depois, proteger só para administradores)
app.get("/api/sugestoes", (req, res) => {
  res.json(sugestoes);
});

// ---------- INICIAR ----------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
