// Classe Parquímetro
class Parquimetro {
  constructor() {
    this.tabelaValores = {
      1: 30,   // R$1,00 → 30 minutos
      2: 60,   // R$2,00 → 60 minutos
      3: 120   // R$3,00 → 120 minutos
    };
    this.valorMaximo = 3; // Não acumula mais que 2h
  }

  calcularTempo(valorInserido) {
    if (valorInserido < 1) {
      return { mensagem: "Valor insuficiente", tempo: 0, troco: 0 };
    }

    let valorConsiderado = Math.min(valorInserido, this.valorMaximo);
    let troco = valorInserido > this.valorMaximo ? (valorInserido - this.valorMaximo) : 0;

    let tempo = this.tabelaValores[valorConsiderado] || 120; // se não achar, assume máximo

    return {
      mensagem: "Tempo calculado com sucesso",
      tempo: tempo,
      troco: troco.toFixed(2)
    };
  }
}

// Classe Interface
class InterfaceParquimetro {
  constructor() {
    this.parquimetro = new Parquimetro();
    this.input = document.getElementById("valor");
    this.resultado = document.getElementById("resultado");
    this.botao = document.getElementById("calcular");

    this.botao.addEventListener("click", () => this.exibirResultado());
  }

  exibirResultado() {
    const valorInserido = parseFloat(this.input.value);

    if (isNaN(valorInserido)) {
      this.resultado.innerHTML = "Digite um valor válido!";
      return;
    }

    const { mensagem, tempo, troco } = this.parquimetro.calcularTempo(valorInserido);

    if (mensagem === "Valor insuficiente") {
      this.resultado.innerHTML = `<span style="color:red">${mensagem}</span>`;
    } else {
      this.resultado.innerHTML = `
        <p>${mensagem}</p>
        <p><strong>Tempo: </strong>${tempo} minutos</p>
        <p><strong>Troco: </strong>R$ ${troco}</p>
      `;
    }
  }
}

// Inicializar aplicação
document.addEventListener("DOMContentLoaded", () => {
  new InterfaceParquimetro();
});
