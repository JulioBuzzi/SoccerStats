import { Link, NavLink } from "react-router";
import BuscaRapida from "./BuscaRapida";
import RodadaAtual from "./RodadaAtual";
import logo from "../assets/logo.svg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-logo">
        <img src={logo} alt="SoccerStats" />
        <span>SoccerStats</span>
      </Link>

      <nav className="header-nav">
        <NavLink to="/" end>
          Partidas
        </NavLink>
        <NavLink to="/classificacao">Classificação</NavLink>
        <NavLink to="/times">Times</NavLink>
        <NavLink to="/arbitros">Árbitros</NavLink>
        <NavLink to="/estadios">Estádios</NavLink>
      </nav>

      <div className="header-direita">
        <RodadaAtual />
        <BuscaRapida />
      </div>
    </header>
  );
}

export default Header;