const carrinho = [
  { nome: "Caderno",     preco: 18.5, qtd: 3 },
  { nome: "Caneta",      preco: 4,    qtd: 10 },
  { nome: "Mochila",     preco: 150,  qtd: 1 },
  { nome: "Calculadora", preco: 80,   qtd: 0 },
  { nome: "Fone",        preco: 95,   qtd: 2 }
];

// ---- PARTE DO ALUNO: complete as três funções (arrow functions) ----

// 1) map: devolva um array com o subtotal (preco * qtd) de cada item
const subtotais = itens => itens.map(i => i.preco * i.qtd);

// 2) filter: devolva só os itens com qtd maior que zero
const itensLevados = itens => itens.filter(i => i.qtd > 0);

// 3) reduce: devolva o total a pagar (soma de preco * qtd)
const totalCarrinho = itens => itens.reduce((acc, i) => acc + (i.preco * i.qtd), 0);

// ---- PARTE PRONTA: não altere daqui para baixo ----

const mostrarTabela = (id, lista) => {
  const tbody = document.getElementById(id);

  tbody.innerHTML = "";

  lista.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>R$ ${item.preco.toFixed(2)}</td>
      <td>${item.qtd}</td>
      <td>R$ ${(item.preco * item.qtd).toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });
};

mostrarTabela("tabela-carrinho", itensLevados(carrinho));
document.getElementById("total").textContent = "R$ " + totalCarrinho(carrinho).toFixed(2);