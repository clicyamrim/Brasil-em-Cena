import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-interno">
        <Link to="/" className="logo">
           Brasil em <span>Cena</span>
        </Link>
        <nav className="menu">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/filmes">Filmes</NavLink>
          <NavLink to="/eixos">Eixos</NavLink>
          <NavLink to="/sugerir">Sugerir</NavLink>
          <NavLink to="/login" className="botao-menu">Entrar</NavLink>
        </nav>
      </div>
    </header>
  );
}
