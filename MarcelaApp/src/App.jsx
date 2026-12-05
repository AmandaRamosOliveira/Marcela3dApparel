import { useState, useEffect } from "react";
import "./App.css";
import imgNatal2 from "./assets/imgNatal2.png";
import LogoNatalCar from "./assets/LogoNatalCar.png"
import imgNatal1 from "./assets/imgNatal1.png"
function App() {
  const imagens = [LogoNatalCar, imgNatal1, imgNatal2];

  const [slideAtual, setSlideAtual] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;

    const intervalo = setInterval(() => {
      setSlideAtual((atual) => (atual + 1) % imagens.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, [autoplay, imagens.length]);
  function proximoSlide() {
    setSlideAtual((atual) => (atual + 1) % imagens.length);
  }
  function slideAnterior() {
    setSlideAtual((atual) => (atual - 1 + imagens.length) % imagens.length);
  }
  return (

    <div className="App-body" id="inicio">
      <div className="App-Texto">
        <h3 id="App-h3">IDEIAS EM TRÊS DIMENSÕES</h3>
        <h2>
          Impressão 3D sob medida para tornar <br />
          suas ideias reais.
        </h2>
        <h5>
          Peças exclusivas para decorar, organizar, presentear <br />
          ou solucionar desafios do dia a dias — do conceito à sua mão.
        </h5>

        <div className="App-botoes">
          <a href="https://wa.me/556195599158" target="_blank" rel="noopener noreferrer"  id="botaoWhats">Falar pelo WhatsApp</a>
          <a id="catalogo" href="#categorias">Ver catálogo</a>
        </div>

      </div>
      <div className="carousel slide">
        <div className="carousel-inner">
          {imagens.map((imagem, index) => (
            <div
              key={index}
              className={`carousel-item ${
                slideAtual === index ? "active" : ""
              }`}
            >
              <img
                src={imagem}
                className="d-block w-100 rounded-5"
                alt={`Imagem ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-between align-items-center">

          <div className="carousel-indicators">
            {imagens.map((_, index) => (
              <button
                key={index}
                type="button"
                className={slideAtual === index ? "active" : ""}
                aria-current={slideAtual === index ? "true" : undefined}
                aria-label={`Slide ${index + 1}`}
                onClick={() => setSlideAtual(index)}
              />
            ))}
          </div>

          <div className="carousel-controles">
            <button
              className="btn-icon btn-sm carousel-control-play-pause"
              type="button"
              aria-label={autoplay ? "Pause" : "Play"}
              onClick={() => setAutoplay(!autoplay)}
            >
              {autoplay ? "❚❚" : "▶"}
            </button>

            <button
              className="btn-icon btn-sm"
              type="button"
              aria-label="Anterior"
              onClick={slideAnterior}
            >
              <span className="carousel-icon-prev" />
            </button>

            <button
              className="btn-icon btn-sm"
              type="button"
              aria-label="Próximo"
              onClick={proximoSlide}
            >
              <span className="carousel-icon-next" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
