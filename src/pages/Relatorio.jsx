import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade grau I";
  if (imc < 40) return "Obesidade grau II";
  return "Obesidade grau III";
}

export default function Relatorio() {
  const navigate = useNavigate();
  const [dados, setDados] = useState(null);

  useEffect(() => {
    const dadosSalvos = sessionStorage.getItem("dadosIMC");

    if (dadosSalvos) {
      try {
        setDados(JSON.parse(dadosSalvos));
      } catch {
        sessionStorage.removeItem("dadosIMC");
      }
    }
  }, []);

  if (!dados) {
    return (
      <main className="pagina">
        <section className="card">
          <p className="subtitulo">Relatório</p>
          <h1>Nenhum resultado</h1>
          <p className="mensagem">Nenhum cálculo de IMC foi realizado nesta sessão.</p>
          <button
            type="button"
            className="botao botao-primario"
            onClick={() => navigate("/")}
          >
            Voltar
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="pagina">
      <section className="relatorio">
        <p className="subtitulo">Relatório de IMC</p>
        <h1>Resultado do IMC</h1>

        <div className="dados">
          <div>
            <span>Nome</span>
            <strong>{dados.nome || "Não informado"}</strong>
          </div>
          <div>
            <span>Peso</span>
            <strong>{dados.peso} kg</strong>
          </div>
          <div>
            <span>Altura</span>
            <strong>{dados.altura} m</strong>
          </div>
          <div>
            <span>IMC</span>
            <strong>{dados.imc}</strong>
          </div>
          <div>
            <span>Classificação</span>
            <strong>{classificarIMC(Number(dados.imc))}</strong>
          </div>
        </div>

        <button
          type="button"
          className="botao botao-secundario"
          onClick={() => navigate(-1)}
        >
          Voltar
        </button>
      </section>
    </main>
  );
}
