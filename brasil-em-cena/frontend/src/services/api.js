const API = "https://brasil-em-cena.onrender.com/api";

async function pedir(url, opcoes) {
  let resposta;
  try {
    resposta = await fetch(url, opcoes);
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique se o backend está rodando (npm start na pasta backend).");
  }
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    const erro = new Error(dados.erro || "Erro na requisição");
    erro.status = resposta.status; // permite tratar 401 (sessão expirada)
    throw erro;
  }
  return dados;
}

function cabecalhoAutenticado() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function listarEixos() {
  return pedir(`${API}/eixos`);
}

export function listarFilmes({ eixo, q } = {}) {
  const params = new URLSearchParams();
  if (eixo) params.append("eixo", eixo);
  if (q) params.append("q", q);
  return pedir(`${API}/filmes?${params}`);
}

export function buscarFilme(slug) {
  return pedir(`${API}/filmes/${slug}`);
}

export function enviarSugestao(dados) {
  return pedir(`${API}/sugestoes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...cabecalhoAutenticado() },
    body: JSON.stringify(dados),
  });
}

export function cadastrarUsuario({ nome, email, senha }) {
  return pedir(`${API}/auth/cadastro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha }),
  });
}

export function loginUsuario({ email, senha }) {
  return pedir(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  });
}