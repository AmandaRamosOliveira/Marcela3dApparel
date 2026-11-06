import "./PassoaPasso.css";

function PassoaPasso() {
  return (
    <div className="Passo-body">

      <div className="Passo-texto">
        <h4>COMO FUNCIONA</h4>
        <h3>Da referência à peça, sem complicação.</h3>
      </div>

      <div className="Passo-passo">
        <div className="passo-div1">
            <span>01</span>
            <h6>Escolha ou envie sua ideia</h6>
            <p>Selecione uma peça do catálogo ou <br/>
            compartilhe uma foto, desenho ou medida.</p>
        </div>
        <div className="passo-div2">
            <span>02</span>
            <h6>Aprove o modelo</h6>
            <p>Alinhamos detalhes, material, cor, tamanho e <br/>
            orçamento antesde imprimir.</p>
        </div>
        <div className="passo-div3">
            <span>03</span>
            <h6>Receba sua peça</h6>
            <p>Produzimos com cuidado e combinamos a <br/>
            melhor forma de entrega ou retirada.</p>
        </div>
      </div>

    </div>
  );
}
export default PassoaPasso;
