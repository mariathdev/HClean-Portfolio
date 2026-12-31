// Valores ilustrativos em centavos, independentes da tabela comercial.
const catalogo = [
  ["Kit demonstração A", 12500, 2],
  ["Refil demonstração B", 3250, 1],
  ["Acessório demonstração C", 4700, 0],
  ["Item sob medida", null, 0],
];
const el = (id) => document.getElementById(id);
const moeda = (valor) =>
  (valor / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const campos = catalogo.map(([nome, valor, qtd]) => {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "number";
  input.min = 0;
  input.max = 999;
  input.step = 1;
  input.required = true;
  input.value = qtd;
  const info = document.createElement("span");
  info.textContent = nome;
  const preco = document.createElement("small");
  preco.textContent =
    valor === null ? "Sob consulta" : moeda(valor) + " por unidade";
  info.append(preco);
  label.append(info, input);
  el("itens").append(label);
  return input;
});
function calcular() {
  el("linhas").replaceChildren();
  let subtotal = 0,
    pendente = false,
    quantidade = 0;
  for (const [i, [nome, valor]] of catalogo.entries()) {
    const n = campos[i].valueAsNumber;
    if (!campos[i].validity.valid || !n) continue;
    quantidade += n;
    if (valor === null) pendente = true;
    else subtotal += n * valor;
    const linha = document.createElement("div");
    linha.className = "line";
    const soma = document.createElement("span");
    soma.textContent = valor === null ? "A definir" : moeda(valor * n);
    linha.append(n + " × " + nome, soma);
    el("linhas").append(linha);
  }
  const frete = quantidade ? Number(el("entrega").value) : 0;
  const invalido = campos.some((c) => !c.validity.valid);
  el("frete").textContent = moeda(frete);
  el("total").textContent = invalido
    ? "—"
    : pendente
      ? "Sob consulta"
      : moeda(subtotal + frete);
  el("aviso").textContent = invalido
    ? "Informe quantidades inteiras de 0 a 999."
    : !quantidade
      ? "Escolha pelo menos um item."
      : pendente
        ? "Este pedido precisa de cotação manual. Os itens sem preço não são gratuitos."
        : "Valores ilustrativos. Nenhum dado será enviado.";
  el("pdf").disabled = invalido || !quantidade || pendente;
}
el("itens").oninput = calcular;
el("entrega").onchange = calcular;
el("reset").onclick = () => {
  campos.forEach((c, i) => (c.value = catalogo[i][2]));
  el("entrega").selectedIndex = 0;
  calcular();
};
el("pdf").onclick = () => window.print();
calcular();
