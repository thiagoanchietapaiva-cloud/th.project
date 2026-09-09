let barbeiros = JSON.parse(localStorage.getItem('barbeiros')) || [];
let servicos = JSON.parse(localStorage.getItem('servicos')) || [];
let caixa = JSON.parse(localStorage.getItem('caixa')) || [];

function salvarTudo() {
    localStorage.setItem('barbeiros', JSON.stringify(barbeiros));
    localStorage.setItem('servicos', JSON.stringify(servicos));
    localStorage.setItem('caixa', JSON.stringify(caixa));
}

// --- ELEMENTOS DA TELA ---
const inputBarbeiro = document.getElementById('inputBarbeiro');
const btnAddBarbeiro = document.getElementById('btnAddBarbeiro');
const listaBarbeiros = document.getElementById('listaBarbeiros');
const selectBarbeiro = document.getElementById('selectBarbeiro');

const inputServicoNome = document.getElementById('inputServicoNome');
const inputServicoPreco = document.getElementById('inputServicoPreco');
const btnAddServico = document.getElementById('btnAddServico');
const listaServicos = document.getElementById('listaServicos');
const selectServico = document.getElementById('selectServico');

const totalCaixa = document.getElementById('totalCaixa');
const btnVender = document.getElementById('btnVender');
const listaVendas = document.getElementById('listaVendas');

// --- FUNÇÕES BARBEIROS ---
function mostrarBarbeiros() {
    listaBarbeiros.innerHTML = '';
    selectBarbeiro.innerHTML = '<option value="">Selecione</option>';
    barbeiros.forEach((nome, index) => {
        listaBarbeiros.innerHTML += `<li>${nome} <div><button onclick="editarBarbeiro(${index})" style="width:auto; background:#555; color:white; margin-right:5px;">Editar</button><button onclick="removerBarbeiro(${index})" style="width:auto; background:#ff4444; color:white;">X</button></div></li>`;
        selectBarbeiro.innerHTML += `<option value="${nome}">${nome}</option>`;
    });
}
function adicionarBarbeiro() {
    const nome = inputBarbeiro.value.trim();
    if (!nome) return alert('Digite o nome!');
    barbeiros.push(nome);
    inputBarbeiro.value = '';
    salvarTudo(); mostrarBarbeiros();
}

// --- FUNÇÕES SERVIÇOS ---
function mostrarServicos() {
    listaServicos.innerHTML = '';
    selectServico.innerHTML = '<option value="">Selecione</option>';
    servicos.forEach((s, index) => {
        listaServicos.innerHTML += `<li>${s.nome} - R$ ${s.preco} <div><button onclick="editarServico(${index})" style="width:auto; background:#555; color:white; margin-right:5px;">Editar</button><button onclick="removerServico(${index})" style="width:auto; background:#ff4444; color:white;">X</button></div></li>`;
        selectServico.innerHTML += `<option value="${index}">${s.nome} - R$ ${s.preco}</option>`;
    });
}
function adicionarServico() {
    const nome = inputServicoNome.value.trim();
    const preco = parseFloat(inputServicoPreco.value);
    if (!nome || !preco) return alert('Digite nome e preço!');
    servicos.push({ nome, preco });
    inputServicoNome.value = ''; inputServicoPreco.value = '';
    salvarTudo(); mostrarServicos();
}

// --- FUNÇÕES CAIXA ---
function mostrarCaixa() {
    listaVendas.innerHTML = '';
    let total = 0;
    caixa.forEach((venda, index) => {
        total += Number(venda.preco);
        listaVendas.innerHTML += `<li>${venda.barbeiro} fez ${venda.servico} - R$ ${venda.preco} <button onclick="removerVenda(${index})" style="width:auto; padding:4px 8px;">X</button></li>`;
    });
    totalCaixa.innerText = `Total: R$ ${total.toFixed(2)}`;
}
function lancarVenda() {
    const barbeiro = selectBarbeiro.value;
    const servicoIndex = selectServico.value;
    if (!barbeiro || servicoIndex === '') return alert('Escolha barbeiro e serviço!');
    const servico = servicos[servicoIndex];
    caixa.push({ barbeiro: barbeiro, servico: servico.nome, preco: servico.preco });
    salvarTudo(); mostrarCaixa();
}

// --- FUNÇÕES NOVAS: EDITAR E FECHAR - COLOQUEI AQUI ---
window.editarBarbeiro = function(i) {
    const novoNome = prompt("Novo nome do barbeiro:", barbeiros[i]);
    if (novoNome) {
        barbeiros[i] = novoNome.trim();
        salvarTudo(); mostrarBarbeiros();
    }
}
window.editarServico = function(i) {
    const novoNome = prompt("Novo nome:", servicos[i].nome);
    const novoPreco = prompt("Novo preço:", servicos[i].preco);
    if (novoNome && novoPreco) {
        servicos[i] = { nome: novoNome.trim(), preco: parseFloat(novoPreco) };
        salvarTudo(); mostrarServicos();
    }
}
window.removerBarbeiro = function(i) { barbeiros.splice(i,1); salvarTudo(); mostrarBarbeiros(); }
window.removerServico = function(i) { servicos.splice(i,1); salvarTudo(); mostrarServicos(); }
window.removerVenda = function(i) { caixa.splice(i,1); salvarTudo(); mostrarCaixa(); }

window.fecharCaixa = function() {
    if (caixa.length === 0) return alert('Caixa já está vazio!');
    let total = caixa.reduce((s,v)=>s+Number(v.preco),0);
    if (confirm(`Fechar o dia com R$ ${total.toFixed(2)}? Isso vai zerar o caixa.`)) {
        caixa = [];
        salvarTudo(); mostrarCaixa();
    }
}

// --- EVENTOS ---
btnAddBarbeiro.addEventListener('click', adicionarBarbeiro);
btnAddServico.addEventListener('click', adicionarServico);
btnVender.addEventListener('click', lancarVenda);

// --- INICIA ---
mostrarBarbeiros();
mostrarServicos();
mostrarCaixa();