function adicionarItem() {
    const tabela = document.querySelector("#tabelaItens tbody");

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td><input type="number" value="1" min="1" onchange="calcularTotal(this)"></td>
        <td>
            <textarea placeholder="Descrição do item" class="descricao-item" oninput="autoResize(this); primeiraLetraMaiuscula(this); atualizarDivImpressao(this)"></textarea>
            <div class="descricao-print"></div>
        </td>
        <td><input type="text" class="valor-input" value="R$ 0,00" oninput="mascaraValor(this); calcularTotal(this)"></td>
        <td class="totalItem">R$ 0,00</td>
        <td><button class="btn-excluir" onclick="removerItem(this)">X</button></td>
    `;

    tabela.appendChild(linha);
}

function calcularTotal(elemento) {
    const linha = elemento.closest("tr");

    const quantidade = linha.querySelector("td:nth-child(1) input").value;
    const valorUnitario = linha.querySelector("td:nth-child(3) input").value;

    const valorNumerico = parseFloat(valorUnitario.replace('R$', '').replace(/\./g, '').replace(',', '.').trim()) || 0;

    const total = quantidade * valorNumerico;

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

function mascaraValor(input) {
    let valor = input.value.replace(/[^0-9]/g, '');

    if (valor === '') {
        input.value = 'R$ 0,00';
        return;
    }

    valor = (parseInt(valor) / 100).toFixed(2);
    valor = valor.replace('.', ',');
    valor = valor.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    input.value = 'R$ ' + valor;
}

function autoResize(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
}

function atualizarDivImpressao(textarea) {
    const printDiv = textarea.nextElementSibling;
    if (printDiv && printDiv.classList.contains('descricao-print')) {
        printDiv.innerHTML = textarea.value.replace(/\n/g, '<br>');
    }
}

function primeiraLetraMaiuscula(input) {
    let valor = input.value;
    if (valor.length > 0) {
        valor = valor.charAt(0).toUpperCase() + valor.slice(1);
        input.value = valor;
    }
}

