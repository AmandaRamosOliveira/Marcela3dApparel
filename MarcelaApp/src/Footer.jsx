import "./Footer.css";
import logo from "./assets/logo.png";
import { SiInstagram } from "react-icons/si";

function Footer() {
  return (
    <footer id="contato">
      <div className="Footer">
        <div className="Parte1">
          <div className="Footer-logo">
            <img src={logo} alt="Logo Marcela 3D Apparel" />
            <h3 className="Navbar-h3">Marcela 3D Apparel</h3>
          </div>

          <p>
            Impressão 3D pensada para ideias que merecem
            sair da tela.
          </p>
        </div>

        <div className="Parte2">
          <h5>Atentimento</h5>
          <p>Segunda a sexta, 9h às 18h</p>
          <p>Brasilia - DF</p>
        </div>

        <div className="Parte3">
          <h5>Vamos criar juntos?</h5>
          <br/>
          <a
            href="https://wa.me/556195599158"
            target="_blank"
            rel="noopener noreferrer"
            className="Footer-button"
          >
            Chamar no WhatsApp
          </a>
        </div>
        <a
          href="https://www.instagram.com/marcela.3d.apparel_/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiInstagram />
          Instagram
        </a>
      </div>
    </footer>
  );
}
export default Footer;
