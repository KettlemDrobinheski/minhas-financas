// Selecionando os elementos do HTML
const formulario = document.getElementById("form-transacao");
const tituloFormulario = document.getElementById("titulo-formulario");
const botaoSalvar = document.getElementById("salvar-transacao");
const botaoCancelar = document.getElementById("cancelar-edicao");
const lista = document.getElementById("lista-transacoes");
const saldo = document.getElementById("saldo");
const entradas = document.getElementById("entradas");
const saidas = document.getElementById("saidas");

let idEmEdicao = null;
// Recuperando movimentações salvas
let transacoes = JSON.parse(
    localStorage.getItem("transacoes")
) || [];

// Formatando valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Salvando movimentações
function salvarTransacoes() {
    localStorage.setItem(
        "transacoes",
        JSON.stringify(transacoes)
    );
}

// Atualizando o sistema
function atualizarTela() {
    lista.innerHTML = "";

    let totalEntradas = 0;
    let totalSaidas = 0;

    transacoes.forEach(function (transacao) {

        if (transacao.tipo === "entrada") {
            totalEntradas += transacao.valor;
        } else {
            totalSaidas += transacao.valor;
        }

        const linha = document.createElement("tr");

        const dados = [
            transacao.data.split("-").reverse().join("/"),
            transacao.descricao,
            transacao.tipo === "entrada" ? "Entrada" : "Saída",
            transacao.categoria || "Sem categoria",
            formatarMoeda(transacao.valor)
        ];

        dados.forEach(function (dado) {
            const celula = document.createElement("td");
            celula.textContent = dado;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");
        const botao = document.createElement("button");

        botao.textContent = "Excluir";
        botao.addEventListener("click", function () {
            excluirTransacao(transacao.id);
        });

        const botaoEditar = document.createElement("button");

botaoEditar.textContent = "Editar";
botaoEditar.type = "button";
botaoEditar.addEventListener("click", function () {
    editarTransacao(transacao.id);
});

acoes.appendChild(botaoEditar);

        acoes.appendChild(botao);
        linha.appendChild(acoes);
        lista.appendChild(linha);
    });

    entradas.textContent = formatarMoeda(totalEntradas);
    saidas.textContent = formatarMoeda(totalSaidas);
    saldo.textContent = formatarMoeda(
        totalEntradas - totalSaidas
    );
}

// Volta ao modo de cadastro e restaura as categorias do tipo inicial.
function limparFormulario() {
    idEmEdicao = null;
    formulario.reset();
    carregarCategorias();
    atualizarModoFormulario();
}

// Mantém os textos e a ação de cancelar de acordo com o modo atual.
function atualizarModoFormulario() {
    const emEdicao = idEmEdicao !== null;
    tituloFormulario.textContent = emEdicao ? "Editar movimentação" : "Nova movimentação";
    botaoSalvar.textContent = emEdicao ? "Salvar alterações" : "Adicionar";
    botaoCancelar.hidden = !emEdicao;
}

botaoCancelar.addEventListener("click", limparFormulario);

// Cadastra ou atualiza uma movimentação.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const descricao = document.getElementById("descricao").value.trim();
    const valor = Number(document.getElementById("valor").value);
    const tipo = campoTipo.value;
    const categoria = campoCategoria.value;
    const data = document.getElementById("data").value;

    if (
        !descricao ||
        !Number.isFinite(valor) ||
        valor <= 0 ||
        !data ||
        !categorias[tipo]?.includes(categoria)
    ) {
        alert("Preencha os campos corretamente.");
        return;
    }

    const dados = { descricao, valor, tipo, categoria, data };

    if (idEmEdicao === null) {
        transacoes.push({ id: Date.now(), ...dados });
    } else {
        const transacao = transacoes.find(function (item) {
            return item.id === idEmEdicao;
        });

        if (!transacao) {
            limparFormulario();
            alert("Movimentação não encontrada.");
            return;
        }

        // Atualiza apenas os campos do formulário, mantendo o identificador.
        Object.assign(transacao, dados);
    }

    salvarTransacoes();
    atualizarTela();
    limparFormulario();
});

// Excluindo uma movimentação
function excluirTransacao(id) {
    if (!confirm("Deseja excluir esta movimentação?")) {
        return;
    }

    transacoes = transacoes.filter(function (transacao) {
        return transacao.id !== id;
    });

    salvarTransacoes();
    if (idEmEdicao === id) {
        limparFormulario();
    }
    atualizarTela();
}

// Carregando o sistema
atualizarTela();
const campoTipo = document.getElementById("tipo");
const campoCategoria = document.getElementById("categoria");

const categorias = {
    entrada: [
        "Salário",
        "Renda extra",
        "Comissões",
        "Vendas",
        "Benefícios",
        "Reembolsos",
        "Outros"
    ],

    saida: [
        "Alimentação",
        "Aluguel",
        "Água",
        "Energia elétrica",
        "Internet",
        "Telefone",
        "Transporte",
        "Combustível",
        "Saúde",
        "Educação",
        "Beleza",
        "Pets",
        "Lazer",
        "Compras",
        "Parcelamentos",
        "Assinaturas",
        "Impostos",
        "Outros",
    ]
};
function carregarCategorias() {
    const tipo = campoTipo.value;

    // Limpa as categorias anteriores e mantém a opção padrão.
    campoCategoria.innerHTML = '<option value="">Selecione uma categoria</option>';

    categorias[tipo].forEach(function (categoria) {
        const opcao = document.createElement("option");

        opcao.value = categoria;
        opcao.textContent = categoria;

        campoCategoria.appendChild(opcao);
    });
};

campoTipo.addEventListener("change", carregarCategorias);

carregarCategorias();

function editarTransacao(id) {
    const transacao = transacoes.find(function (item) {
        return item.id === id;
    });

    if (!transacao) {
        alert('Movimentação não encontrada.');
        return;
    }

    idEmEdicao = id;
    atualizarModoFormulario();

    document.getElementById("descricao").value = transacao.descricao;
    document.getElementById("valor").value = transacao.valor;
    campoTipo.value = transacao.tipo;

    carregarCategorias();

    campoCategoria.value = transacao.categoria || "";

    document.getElementById("data").value = transacao.data;
}
