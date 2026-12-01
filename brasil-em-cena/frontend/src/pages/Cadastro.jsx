import { useState } from "react";
import { Link } from "react-router-dom";
import Mensagem from "../components/Mensagem.jsx";

export default function Cadastro() {
  const [form, setForm] = useState({ nome: "", email: "", senha: "", confirmar: "" });
  const [msg, setMsg] = useState(null);

  function mudar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function enviar(e) {
    e.preventDefault();
    if (form.senha !== form.confirmar) {
      setMsg({ tipo: "erro", texto: "As senhas não conferem." });
      return;
    }
    // TODO: chamar a rota de cadastro da API quando ela existir
    setMsg({ tipo: "aviso", texto: "Cadastro ainda não implementado na API (próxima etapa)." });
  }

  return (
    <div className="container secao estreito">
      <h1>Criar conta</h1>
      {msg && <Mensagem tipo={msg.tipo}>{msg.texto}</Mensagem>}
      <form onSubmit={enviar} className="formulario">
        <label>Nome
          <input className="campo" name="nome" required value={form.nome} onChange={mudar} />
        </label>
        <label>E-mail
          <input className="campo" name="email" type="email" required value={form.email} onChange={mudar} />
        </label>
        <label>Senha
          <input className="campo" name="senha" type="password" required minLength={6} value={form.senha} onChange={mudar} />
        </label>
        <label>Confirmar senha
          <input className="campo" name="confirmar" type="password" required value={form.confirmar} onChange={mudar} />
        </label>
        <button className="botao" type="submit">Cadastrar</button>
      </form>
      <p>Já tem conta? <Link to="/login">Entrar</Link></p>
    </div>
  );
}
