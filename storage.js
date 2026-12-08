// storage.js - cuida só do Web Storage (localStorage)

const CHAVE = "historicoCeps";
const MAXIMO = 5;

// Lê o histórico salvo. O localStorage só guarda texto,
// então usamos JSON.parse para voltar a ser uma lista.
export function lerHistorico() {
  const texto = localStorage.getItem(CHAVE);
  return texto ? JSON.parse(texto) : [];
}

// Salva uma consulta nova no começo da lista (sem repetir)
export function salvarHistorico(dados) {
  const historico = lerHistorico().filter((item) => item.cep !== dados.cep);

  historico.unshift({
    cep: dados.cep,
    logradouro: dados.logradouro,
    bairro: dados.bairro,
    localidade: dados.localidade,
    uf: dados.uf,
  });

  // guarda só os 5 últimos
  const ultimos = historico.slice(0, MAXIMO);

  // JSON.stringify transforma a lista em texto para salvar
  localStorage.setItem(CHAVE, JSON.stringify(ultimos));
  return ultimos;
}

export function limparHistorico() {
  localStorage.removeItem(CHAVE);
}
