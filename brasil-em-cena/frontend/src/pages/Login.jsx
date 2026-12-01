import { useState } from "react";
import { Link } from "react-router-dom";
import Mensagem from "../components/Mensagem.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", senha: "" });
  const [aviso, setAviso] = useState(false);

  function enviar(e) {
    e.preventDefault();
    // TODO: chamar a rota de login da API quando ela existir
    setAviso(true);
  }

  return (
    <div className="container secao estreito">
      <h1>Luz, câmera, entrar.</h1>
      {aviso && <Mensagem tipo="aviso">Login ainda não implementado na API (próxima etapa).</Mensagem>}
      <form onSubmit={enviar} className="formulario">
        <label>E-mail
          <input className="campo" type="email" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>Senha
          <input className="campo" type="password" required value={form.senha}
            onChange={(e) => setForm({ ...form, senha: e.target.value })} />
        </label>
        <button className="botao" type="submit">Entrar</button>
      </form>
      <p>Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link></p>
      <p><Link to="/sugerir">Continuar como visitante</Link></p>
    </div>
  );
}
