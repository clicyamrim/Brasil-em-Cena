const API = "http://localhost:3000/api";

async function pedir(url, opcoes) {
  const resposta = await fetch(url, opcoes);
  const dados = await resposta.json();
  if (!resposta.ok) throw new Error(dados.erro || "Erro na requisição");
  return dados;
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
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
}
