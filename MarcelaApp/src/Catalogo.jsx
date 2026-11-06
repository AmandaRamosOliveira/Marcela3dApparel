import { useState } from "react";
import "./Catalogo.css";
import imgtest from "./assets/imgtest.png";
function Catalogo() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const produtos = [
    {
      nome: "Produto 1",
      descricao: "descrição",
      categoria: "Decoração",
      preco: "A partir de: R$ 10",
      imagem: imgtest,
    },
    {
      nome: "Produto 2",
      descricao: "descrição",
      categoria: "Decoração",
      preco: "A partir de: R$ 50",
      imagem: imgtest,
    },
    {
      nome: "Produto 3",
      descricao: "descrição",
      categoria: "Organização",
      preco: "A partir de: R$ 70",
      imagem: imgtest,
    },
    {
      nome: "Produto 4",
      descricao: "Descrição",
      categoria: "Organização",
      preco: "A partir de: R$ 15",
      imagem: imgtest,
    },
    {
      nome: "Produto 5",
      descricao: "descrição",
      categoria: "Presente",
      preco: "A partir de: R$ 45",
      imagem: imgtest,
    },
    {
      nome: "Produto 6",
      descricao: "descrição",
      categoria: "Presente",
      preco: "A partir de: R$ 50",
      imagem: imgtest,
    },
    {
      nome: "Peça Funcional",
      descricao: "Suportes, encaixes e soluções feitas para a sua necessidade.",
      categoria: "Peças Personalizadas",
      preco: "Sob consulta",
      imagem: imgtest,
    },
    {
      nome: "Protótipo 3D",
      descricao: "Transforme um esboço em um protótipo físico para testar e evoluir.",
      categoria: "Peças Personalizadas",
      preco: "Sob consulta",
      imagem: imgtest,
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
