// main.js - junta os módulos e controla os eventos

import { buscarCep } from "./api.js";
import { lerHistorico, salvarHistorico, limparHistorico } from "./storage.js";
import {
  mostrarCarregando,
  mostrarResultado,
  mostrarErro,
  renderizarHistorico,
} from "./dom.js";

const form = document.getElementById("form-cep");
const inputCep = document.getElementById("cep");
const btnLimpar = document.getElementById("btn-limpar");

async function consultar(cep) {
  mostrarCarregando();
  try {
    const dados = await buscarCep(cep);
    mostrarResultado(dados);
    const historico = salvarHistorico(dados);
    renderizarHistorico(historico, consultarDoHistorico);
  } catch (erro) {
    mostrarErro(erro.message);
  }
}

function consultarDoHistorico(cep) {
  inputCep.value = cep;
  consultar(cep);
}

// Evento: enviar o formulário
form.addEventListener("submit", (evento) => {
  evento.preventDefault(); // não recarrega a página
  consultar(inputCep.value);
});

// Evento: limpar o histórico
btnLimpar.addEventListener("click", () => {
  limparHistorico();
  renderizarHistorico([], consultarDoHistorico);
});

// Ao abrir a página, mostra o histórico que já estava salvo
renderizarHistorico(lerHistorico(), consultarDoHistorico);
