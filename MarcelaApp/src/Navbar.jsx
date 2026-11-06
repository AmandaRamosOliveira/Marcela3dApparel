import "./Navbar.css";
import logo from "./assets/logo.png";

function Navbar() {

  return (
    <nav className="Navbar">
      <div className="Navbar-logo">
        <img src={logo} alt="Logo Marcela 3D Apparel"/>
        <h3 className="Navbar-h3">Marcela 3D Apparel</h3>
      </div>

      <div className="Navbar-links">
        <a className="nav-link" href="#inicio">
          Início
        </a>
        <a className="nav-link" href="#categorias">
          Categorias
        </a>
        <a className="nav-link" href="#contato">
          Contato
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
