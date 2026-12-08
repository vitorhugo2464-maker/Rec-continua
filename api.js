// api.js - cuida só das requisições (API)

const URL_BASE = "https://viacep.com.br/ws";

// Função assíncrona: pede os dados do CEP para a API ViaCEP
export async function buscarCep(cep) {
  // tira tudo que não for número
  const cepLimpo = cep.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    throw new Error("O CEP precisa ter 8 números.");
  }

  // 1) requisição -> 2) o servidor processa -> 3) resposta
  const resposta = await fetch(`${URL_BASE}/${cepLimpo}/json/`);

  if (!resposta.ok) {
    throw new Error("Erro ao consultar a API. Tente de novo.");
  }

  // converte a resposta de JSON (texto) para objeto JS
  const dados = await resposta.json();

  // a ViaCEP devolve { erro: true } quando o CEP não existe
  if (dados.erro) {
    throw new Error("CEP não encontrado.");
  }

  return dados;
}
