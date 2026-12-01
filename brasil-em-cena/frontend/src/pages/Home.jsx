import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listarEixos, listarFilmes } from "../services/api.js";
import EixoCard from "../components/EixoCard.jsx";
import FilmeCard from "../components/FilmeCard.jsx";
import Mensagem from "../components/Mensagem.jsx";

export default function Home() {
  const [eixos, setEixos] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([listarEixos(), listarFilmes()])
      .then(([e, f]) => {
        setEixos(e);
        setFilmes(f.slice(0, 3));
      })
      .catch(() => setErro("Não foi possível conectar à API. Ela está rodando em localhost:3000?"));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="selo">Cinema · Geografia · ENEM</span>
          <h1>Seu próximo repertório começa com uma cena.</h1>
          <p>
            Descubra histórias brasileiras, aprenda Geografia e transforme o
            cinema nacional em repertório sociocultural para a redação do ENEM.
          </p>
          <div className="hero-botoes">
            <Link to="/filmes" className="botao">Explorar filmes</Link>
            <Link to="/eixos" className="botao botao-claro">Ver eixos</Link>
          </div>
        </div>
      </section>

      <section className="container secao">
        {erro && <Mensagem>{erro}</Mensagem>}
        <h2>Cinco caminhos para ler o Brasil</h2>
        <div className="grade grade-eixos">
          {eixos.map((e, i) => <EixoCard key={e.id} eixo={e} numero={i + 1} />)}
        </div>
      </section>

      <section className="container secao">
        <h2>Filmes em destaque</h2>
        <div className="grade grade-filmes">
          {filmes.map((f) => <FilmeCard key={f.id} filme={f} />)}
        </div>
      </section>

      <section className="container secao passos">
        <h2>Não basta assistir. É preciso compreender.</h2>
        <div className="grade grade-passos">
          <div><b>01</b><h3>Assista</h3><p>Escolha um filme pelo tema ou eixo.</p></div>
          <div><b>02</b><h3>Compreenda</h3><p>Explore os conteúdos geográficos da narrativa.</p></div>
          <div><b>03</b><h3>Argumente</h3><p>Use o filme como repertório na redação.</p></div>
        </div>
      </section>
    </>
  );
}
