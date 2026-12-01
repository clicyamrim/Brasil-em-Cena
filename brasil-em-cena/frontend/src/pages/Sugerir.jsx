import { useEffect, useState } from "react";
import { enviarSugestao, listarEixos } from "../services/api.js";
import Mensagem from "../components/Mensagem.jsx";

export default function Sugerir() {
  const [eixos, setEixos] = useState([]);
  const [form, setForm] = useState({ titulo_filme: "", eixo: "", justificativa: "" });
  const [resultado, setResultado] = useState(null);

  useEffect(() => {
    listarEixos().then(setEixos).catch(() => {});
  }, []);

  function mudar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    try {
      await enviarSugestao(form);
      setResultado({ tipo: "sucesso", texto: "Sugestão enviada! Obrigado por contribuir." });
      setForm({ titulo_filme: "", eixo: "", justificativa: "" });
    } catch (err) {
      setResultado({ tipo: "erro", texto: err.message });
    }
  }

  return (
    <div className="container secao estreito">
      <h1>Sugerir um filme</h1>
      <p>Conhece um filme brasileiro que ajuda a entender a Geografia? Conte para a gente.</p>

      {resultado && <Mensagem tipo={resultado.tipo}>{resultado.texto}</Mensagem>}

      <form onSubmit={enviar} className="formulario">
        <label>Título do filme
          <input className="campo" name="titulo_filme" value={form.titulo_filme} onChange={mudar} required />
        </label>
        <label>Eixo temático
          <select className="campo" name="eixo" value={form.eixo} onChange={mudar}>
            <option value="">Não sei / outro</option>
            {eixos.map((e) => <option key={e.id} value={e.slug}>{e.nome}</option>)}
          </select>
        </label>
        <label>Por que ele combina com o tema?
          <textarea className="campo" name="justificativa" rows="4" value={form.justificativa} onChange={mudar} />
        </label>
        <button className="botao" type="submit">Enviar sugestão</button>
      </form>
    </div>
  );
}
