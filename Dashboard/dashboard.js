let tabela;
let filtroSetor;
let grafico = null;
let dadosGlobais = [];

// 🔹 Inicialização correta
window.onload = () => {
    tabela = document.getElementById("tabelaAuditorias");
    filtroSetor = document.getElementById("filtroSetor");

    carregarAuditorias();
};

// 🔹 Carregar auditorias
function carregarAuditorias() {
    fetch("http://127.0.0.1:5000/auditorias")
    .then(res => res.json())
    .then(data => {

        console.log("DADOS:", data);

        dadosGlobais = data;

        atualizarTabela();
        atualizarFiltro();
        carregarGrafico();

    })
    .catch(err => console.error(err));
}

// 🔹 Atualizar tabela
function atualizarTabela() {
    if (!tabela) return;

    tabela.innerHTML = "";

    const valorSelecionado = filtroSetor.value;

    dadosGlobais.forEach(a => {
        if (valorSelecionado && a.setor !== valorSelecionado) return;

        tabela.innerHTML += `
            <tr>
                <td>${a.id}</td>
                <td>${a.data}</td>
                <td>${a.setor}</td>
                <td>${a.responsavel}</td>
            </tr>
        `;
    });
}

// 🔹 Atualizar filtro
function atualizarFiltro() {
    const valorSelecionado = filtroSetor.value;
    const setores = new Set();

    dadosGlobais.forEach(a => setores.add(a.setor));

    filtroSetor.innerHTML = '<option value="">Todos</option>';

    setores.forEach(s => {
        filtroSetor.innerHTML += `<option value="${s}">${s}</option>`;
    });

    filtroSetor.value = valorSelecionado;
}

// 🔹 Atualizar gráfico
function carregarGrafico() {
    if (!dadosGlobais || dadosGlobais.length === 0) {
        console.log("Sem dados para o gráfico");
        return;
    }

    const valorSelecionado = filtroSetor.value;

    const filtrados = valorSelecionado
        ? dadosGlobais.filter(a => a.setor === valorSelecionado)
        : dadosGlobais;

    const contagem = {};

    filtrados.forEach(a => {
        if (!contagem[a.setor]) {
            contagem[a.setor] = 0;
        }
        contagem[a.setor]++;
    });

    const labels = Object.keys(contagem);
    const valores = Object.values(contagem);

    const ctx = document.getElementById("grafico");

    if (!ctx) {
        console.error("Canvas não encontrado!");
        return;
    }

    if (grafico) grafico.destroy();

    grafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Auditorias por Setor',
                data: valores
            }]
        }
    });
}

// 🔹 Botão filtrar
function filtrar() {
    atualizarTabela();
    carregarGrafico();
}

function logout() {
    localStorage.clear();
    window.location.href = "../login/login.html";
}