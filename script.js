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
let mensagemDeErro = "";

// A comparação com a data normalizada rejeita dias inexistentes, como 31/04.
function dataValida(data) {
    if (typeof data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data) || data.startsWith("0000")) {
        return false;
    }

    const instante = Date.parse(data);
    return Number.isFinite(instante) && new Date(instante).toISOString().slice(0, 10) === data;
}

function transacaoValida(registro) {
    if (!registro || typeof registro !== "object" || Array.isArray(registro)) {
        return false;
    }

    const { id, descricao, tipo, valor, data, categoria } = registro;
    if (!Number.isSafeInteger(id) || id <= 0 ||
        typeof descricao !== "string" || !descricao.trim() ||
        (tipo !== "entrada" && tipo !== "saida") ||
        !Number.isFinite(valor) || valor <= 0 || !dataValida(data)) {
        return false;
    }

    // Registros anteriores à criação das categorias não possuem esse campo.
    return categoria === undefined || categorias[tipo].includes(categoria);
}

// Verifica a lista inteira antes de liberar o histórico e os saldos.
function listaValida(registros) {
    if (!Array.isArray(registros)) {
        return false;
    }

    const ids = new Set();
    const totais = { entrada: 0, saida: 0 };
    for (const registro of registros) {
        if (!transacaoValida(registro) || ids.has(registro.id)) {
            return false;
        }
        ids.add(registro.id);
        totais[registro.tipo] += registro.valor;
        if (!Number.isFinite(totais[registro.tipo])) {
            return false;
        }
    }
    return true;
}

// Uma chave ausente indica primeiro acesso. Uma falha mantém os dados indisponíveis.
function carregarTransacoes() {
    let dados;
    try {
        dados = localStorage.getItem("transacoes");
    } catch {
        mensagemDeErro = "Não foi possível ler suas movimentações. Verifique o acesso ao armazenamento do navegador e recarregue a página.";
        return null;
    }

    if (dados === null) {
        return [];
    }

    let registros;
    try {
        registros = JSON.parse(dados);
    } catch {
        mensagemDeErro = "Não foi possível interpretar os dados salvos. Preserve o conteúdo original antes de tentar recuperá-lo.";
        return null;
    }

    if (!listaValida(registros)) {
        mensagemDeErro = "Há dados inválidos ou identificadores repetidos nas movimentações. Preserve os dados originais e verifique os registros antes de recarregar a página.";
        return null;
    }
    return registros;
}

// Formatando valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Salvando movimentações
function salvarTransacoes() {
    // Nunca sobrescrever registros que não conseguimos carregar.
    if (transacoes === null) {
        return;
    }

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
    if (transacoes === null) {
        return;
    }

    const descricao = document.getElementById("descricao").value.trim();
    const valor = Number(document.getElementById("valor").value);
    const tipo = campoTipo.value;
    const categoria = campoCategoria.value;
    const data = document.getElementById("data").value;

    const dados = { descricao, valor, tipo, categoria, data };
    const id = idEmEdicao ?? Date.now();
    if (!categoria || !transacaoValida({ id, ...dados })) {
        alert("Preencha os campos corretamente.");
        return;
    }

    // Valida o resultado antes de substituir a lista ou gravar no navegador.
    const proposta = [...transacoes];
    if (idEmEdicao === null) {
        proposta.push({ id, ...dados });
    } else {
        const indice = transacoes.findIndex(function (item) {
            return item.id === idEmEdicao;
        });

        if (indice === -1) {
            limparFormulario();
            alert("Movimentação não encontrada.");
            return;
        }

        // Atualiza apenas os campos do formulário, mantendo o identificador.
        proposta[indice] = { ...transacoes[indice], ...dados };
    }

    if (!listaValida(proposta)) {
        alert("Não foi possível salvar. Verifique o total das movimentações ou tente novamente se o identificador se repetiu.");
        return;
    }
    transacoes = proposta;
    salvarTransacoes();
    atualizarTela();
    limparFormulario();
});

// Excluindo uma movimentação
function excluirTransacao(id) {
    if (transacoes === null) {
        return;
    }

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

// Exibe o bloqueio sem alterar o conteúdo original do navegador.
function bloquearOperacoes() {
    // Evita apresentar saldos zerados quando os valores são desconhecidos.
    saldo.textContent = entradas.textContent = saidas.textContent = "—";
    for (const campo of formulario.elements) {
        campo.disabled = true;
    }

    const aviso = document.createElement("p");
    aviso.setAttribute("role", "alert");
    aviso.textContent = mensagemDeErro + " As alterações estão bloqueadas para proteger seus dados.";
    formulario.before(aviso);
}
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

// As categorias precisam estar definidas antes de validar os registros.
let transacoes = carregarTransacoes();
if (transacoes === null) {
    bloquearOperacoes();
} else {
    atualizarTela();
}
carregarCategorias();

function editarTransacao(id) {
    if (transacoes === null) {
        return;
    }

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
