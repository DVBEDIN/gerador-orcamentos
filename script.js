function adicionarItem() {
    const tabela = document.querySelector("#tabelaItens tbody");

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td><input type="number" value="1" min="1" onchange="calcularTotal(this)"></td>
        <td><input type="text" placeholder="Descrição do item" oninput="primeiraLetraMaiuscula(this)"></td>
        <td><span class="rs-label">R$</span> <input type="number" value="0" min="0" step="0.01" onchange="calcularTotal(this)"></td>
        <td class="totalItem">R$ 0,00</td>
        <td><button class="btn-excluir" onclick="removerItem(this)">X</button></td>
    `;

    tabela.appendChild(linha);
}

function calcularTotal(elemento) {
    const linha = elemento.closest("tr");

    const quantidade = linha.querySelector("td:nth-child(1) input").value;
    const valorUnitario = linha.querySelector("td:nth-child(3) input").value;

    const total = quantidade * valorUnitario;

    linha.querySelector(".totalItem").innerText = "R$ " + total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    atualizarTotalGeral();
}

function removerItem(botao) {
    botao.closest("tr").remove();
    atualizarTotalGeral();
}

function atualizarTotalGeral() {
    const totais = document.querySelectorAll(".totalItem");

    let soma = 0;

    totais.forEach(item => {
        soma += parseFloat(item.innerText.replace('R$', '').replace(/\./g, '').replace(',', '.').trim()) || 0;
    });

    document.getElementById("totalGeral").innerText = "R$ " + soma.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function mascaraTelefone(input) {
    let valor = input.value.replace(/[^0-9()-]/g, '');

    if (valor.length > 14) {
        valor = valor.substring(0, 14);
    }

    if (valor.length > 2 && !valor.includes('(')) {
        valor = '(' + valor.substring(0, 2) + ')' + ' ' + valor.substring(2);
    }

    input.value = valor;
}

function primeiraLetraMaiuscula(input) {
    let valor = input.value;
    if (valor.length > 0) {
        valor = valor.charAt(0).toUpperCase() + valor.slice(1);
        input.value = valor;
    }
}

