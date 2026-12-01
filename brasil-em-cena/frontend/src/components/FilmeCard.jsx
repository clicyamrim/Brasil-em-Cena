import { Link } from "react-router-dom";

const CORES = {
  agraria: "#2e7d32",
  urbanizacao: "#1565c0",
  ambiente: "#00897b",
  regional: "#e65100",
  indigenas: "#c62828",
};

export default function FilmeCard({ filme }) {
  const cor = CORES[filme.eixos?.[0]] || "#1565c0";
  return (
    <Link to={`/filmes/${filme.slug}`} className="card-filme">
      <div className="card-filme-capa" style={{ background: `linear-gradient(135deg, ${cor}, #0d1b2a)` }}>
        <span>{filme.titulo}</span>
      </div>
      <div className="card-filme-info">
        <h3>{filme.titulo}</h3>
        <p>{filme.ano} · {filme.direcao}</p>
        <span className="ver">Ver análise →</span>
      </div>
    </Link>
  );
}
