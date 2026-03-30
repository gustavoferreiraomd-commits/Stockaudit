// Define data padrão do dia atual
window.addEventListener('DOMContentLoaded', () => {
    const dataInput = document.getElementById('dataAuditoria');
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const ano = hoje.getFullYear();
    dataInput.value = `${ano}-${mes}-${dia}`;
});

// Array temporário para armazenar produtos da auditoria atual
let auditoriaAtual = [];

const tabelaBody = document.querySelector('#tabelaAuditoria tbody');
const mensagem = document.getElementById('mensagem');

function atualizarTabela() {
    tabelaBody.innerHTML = '';
    auditoriaAtual.forEach((item, index) => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${item.produto}</td>
            <td>${item.categoria}</td>
            <td>${item.local}</td>
            <td>${item.quantidadeEsperada}</td>
            <td>${item.quantidadeEncontrada}</td>
            <td>${item.responsavel}</td>
            <td>${item.dataAuditoria}</td>
            <td><button onclick="removerProduto(${index})">❌</button></td>
        `;

        tabelaBody.appendChild(tr);
    });
}

function removerProduto(index) {
    auditoriaAtual.splice(index, 1);
    atualizarTabela();
}

// Adicionar produto à auditoria
document.getElementById('auditForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const data = {
        produto: this.produto.value.trim(),
        categoria: this.categoria.value,
        local: this.local.value.trim(),
        quantidadeEsperada: parseInt(this.quantidadeEsperada.value),
        quantidadeEncontrada: parseInt(this.quantidadeEncontrada.value),
        dataAuditoria: this.dataAuditoria.value,
        responsavel: this.responsavel.value.trim(),
    };

    if (data.quantidadeEncontrada > data.quantidadeEsperada) {
        alert('A quantidade encontrada não pode ser maior que a esperada.');
        return;
    }

    auditoriaAtual.push(data);
    atualizarTabela();

    this.reset();

    // Reaplica a data padrão após reset
    const dataInput = document.getElementById('dataAuditoria');
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const ano = hoje.getFullYear();
    dataInput.value = `${ano}-${mes}-${dia}`;
});

document.getElementById('finalizarAuditoria').addEventListener('click', () => {
    if (auditoriaAtual.length === 0) {
        alert('Não há produtos para finalizar.');
        return;
    }

    // Pega dados gerais (do primeiro item)
    const dadosGerais = {
        data: auditoriaAtual[0].dataAuditoria,
        setor: auditoriaAtual[0].categoria,
        responsavel: auditoriaAtual[0].responsavel,
        itens: auditoriaAtual.map(item => ({
            produto: item.produto,
            esperado: item.quantidadeEsperada,
            encontrado: item.quantidadeEncontrada
        }))
    };

    fetch("http://127.0.0.1:5000/auditoria", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dadosGerais)
    })
    .then(res => res.json())
    .then(data => {
        mensagem.textContent = `Auditoria salva com sucesso! (${auditoriaAtual.length} itens)`;

        // Limpa auditoria
        auditoriaAtual = [];
        atualizarTabela();
    })
    .catch(err => {
        console.error(err);
        mensagem.textContent = "Erro ao salvar auditoria.";
    });
});

    // Aqui você pode enviar "auditoriaAtual" para o backend ou salvar no banco
    console.log('Auditoria finalizada:', auditoriaAtual);

    mensagem.textContent = `Auditoria finalizada com ${auditoriaAtual.length} produto(s)!`;

    // Limpa auditoria atual
    auditoriaAtual = [];
    atualizarTabela();

    // Não deixa o usuário digitar "e" ou qlqr outra valor "MATEMATICO"
const inputs = document.querySelectorAll('input[type=number]');

inputs.forEach(input => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'e' || event.key === 'E' || event.key === '+' || event.key === '-') {
      event.preventDefault();
    }
  });
});

function visualizar_dashboard() {
    localStorage.clear();
    window.location.href = "../login/login.html";
}