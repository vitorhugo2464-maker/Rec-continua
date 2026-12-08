// dom.js - cuida só de mexer na tela (manipulação do DOM)

const divResultado = document.getElementById("resultado");
const listaHistorico = document.getElementById("historico");

// Cria um parágrafo "Rótulo: valor" dentro de um elemento pai
function criarLinha(pai, rotulo, valor) {
  const p = document.createElement("p");
  const negrito = document.createElement("strong");
  negrito.textContent = rotulo + ": ";
  p.appendChild(negrito);
  p.appendChild(document.createTextNode(valor || "-"));
  pai.appendChild(p);
}

export function mostrarCarregando() {
  divResultado.innerHTML = "";
  const p = document.createElement("p");
  p.className = "carregando";
  p.textContent = "Buscando...";
  divResultado.appendChild(p);
}

export function mostrarResultado(dados) {
  divResultado.innerHTML = "";
  const card = document.createElement("div");
  card.className = "card";

  criarLinha(card, "CEP", dados.cep);
  criarLinha(card, "Rua", dados.logradouro);
  criarLinha(card, "Bairro", dados.bairro);
  criarLinha(card, "Cidade", dados.localidade + " - " + dados.uf);

  divResultado.appendChild(card);
}

export function mostrarErro(mensagem) {
  divResultado.innerHTML = "";
  const card = document.createElement("div");
  card.className = "card erro";
  card.textContent = mensagem;
  divResultado.appendChild(card);
}

// Desenha a lista do histórico. Ao clicar em um item, chama aoClicar(cep)
export function renderizarHistorico(historico, aoClicar) {
  listaHistorico.innerHTML = "";

  if (historico.length === 0) {
    const li = document.createElement("li");
    li.className = "vazio";
    li.textContent = "Nenhuma consulta ainda.";
    listaHistorico.appendChild(li);
    return;
  }

  historico.forEach((item) => {
    const li = document.createElement("li");
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = `${item.cep} - ${item.localidade}/${item.uf}`;
    botao.addEventListener("click", () => aoClicar(item.cep));
    li.appendChild(botao);
    listaHistorico.appendChild(li);
  });
}
