import { useState } from "react";
import "./Catalogo.css";
import lumiLua from "./assets/LuminariaLua.png"
import vaso from "./assets/vasodecorativo.png"
import Org from "./assets/OrgCabos.png"
import Porta from "./assets/PortaCanetas.png"
import chav from "./assets/ChavPatinha.png"
import art from "./assets/GatArt.png"
import hol from "./assets/Peça.png"
import suport from "./assets/suport.png"
function Catalogo() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const produtos = [
    {
      nome: "Luminária Lua",
      descricao: "Luminária com formato de lua.",
      categoria: "Decoração",
      preco: "A partir de: R$ 25",
      imagem: lumiLua,
    },
    {
      nome: "Vaso Geométrico",
      descricao: "Vaso Geométrico moderno.",
      categoria: "Decoração",
      preco: "A partir de: R$ 15",
      imagem: vaso,
    },
    {
      nome: "Organizador de Cabos",
      descricao: "Ajuda manter os cabos organizado e sem embolar",
      categoria: "Organização",
      preco: "A partir de: R$ 10",
      imagem: Org,
    },
    {
      nome: "Porta Canetas",
      descricao: "É um porta caneta que pode também guardar post-it.",
      categoria: "Organização",
      preco: "A partir de: R$ 15",
      imagem: Porta,
    },
    {
      nome: "Chaveiro Patinha",
      descricao: "Chaveiros fofos",
      categoria: "Presente",
      preco: "A partir de: R$ 3,50",
      imagem: chav,
    },
    {
      nome: "Gatinho Articulado",
      descricao: "Uma presente muito fofo e criativo.",
      categoria: "Presente",
      preco: "A partir de: R$ 30",
      imagem: art,
    },
    {
      nome: "Peça Funcional",
      descricao: "Suportes, encaixes e soluções feitas para a sua necessidade.",
      categoria: "Peças Personalizadas",
      preco: "Sob consulta",
      imagem: hol,
    },
    {
      nome: "Protótipo 3D",
      descricao: "Transforme um esboço em um protótipo físico para testar e evoluir.",
      categoria: "Peças Personalizadas",
      preco: "Sob consulta",
      imagem: suport,
    },
  ];
  const produtosFiltrados =
    categoriaSelecionada === "Todos"
      ? produtos
      : produtos.filter(
          (produto) => produto.categoria === categoriaSelecionada,
        );

  return (
    <div className="Catalogo-body" id="categorias">
      <div className="Catalogo-itens">
        <div className="itens">
          <h4>CATÁLOGO</h4>
          <h3>Projetos que começam com uma ideia.</h3>
          <p>
            Explore sugestões iniciais ou use cada peça como ponto de partida
            para uma <br /> criação totalmente personalizada.
          </p>
        </div>

        <div className="catalogo-botoes">
          <button
            className="button"
            onClick={() => setCategoriaSelecionada("Todos")}
          >
            Todos
          </button>
          <button
            className="button"
            onClick={() => setCategoriaSelecionada("Decoração")}
          >
            Decoração
          </button>
          <button
            className="button"
            onClick={() => setCategoriaSelecionada("Organização")}
          >
            Organização
          </button>
          <button
            className="button"
            onClick={() => setCategoriaSelecionada("Presente")}
          >
            Presentes
          </button>
          <button
            className="button"
            onClick={() => setCategoriaSelecionada("Peças Personalizadas")}
          >
            Personalizadas
          </button>
        </div>
      </div>

      <div className="Catalogo-prod">
        {produtosFiltrados.map((produto, index) => (
          <div className="produto-card" key={index}>
            <div className="produto-info">
              <span>{produto.categoria}</span>
              <img src={produto.imagem} alt={produto.nome} />
              <h3>{produto.nome}</h3>
              <p>{produto.descricao}</p>

              <h5>{produto.preco}</h5>
              <br />
              <a
                href="https://wa.me/556195599158"
                target="_blank"
                rel="noopener noreferrer"
                className="buttonInf"
              >
                Pedir pelo WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Catalogo;
