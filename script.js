const nome = document.getElementById('nome');
const PrintarNome = document.getElementById('PrintarNome');
const salvar = document.getElementById('salvar');
const bemvindo = document.getElementById('bemvindo');

function salvarNome(){
    localStorage.setItem('nome', nome.value);
    PrintarNome.innerText = localStorage.getItem('nome');
}
PrintarNome.innerText = localStorage.getItem('nome');

// ======================================================

const salvarTarefa = document.getElementById('salvarTarefa');

function adicionarTarefa(){
    const tarefaInput = document.getElementById('tarefaInput');
    const listaTarefas = document.getElementById('listaTarefas');
    
    let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
    
    tarefas.push(tarefaInput.value);
    
    
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    
    const li = document.createElement('li');
    li.innerText = localStorage.getItem('tarefa');
    li.className = "border p-2 rounded bg-gray-100";
    listaTarefas.appendChild(li);
    
    tarefaInput.value = '';
}

// ======================================================

let visitasCount = 0;
window.onload = () => {
    const listaTarefas = document.getElementById('listaTarefas');
    let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
    
    tarefas.forEach(tarefa => {
        const li = document.createElement('li');
        li.innerText = "-" + tarefa;
        li.className = "border p-2 rounded";
        listaTarefas.appendChild(li);
    })
    visitasCount = parseInt(localStorage.getItem('visitas')) || 0;
    atualizarVisitas();
}

//=========================================================

const visitas = document.getElementById('visitas');

function atualizarVisitas() {
    localStorage.setItem('visitas', visitasCount += 1);
    visitas.innerText = localStorage.getItem('visitas');
}

//=========================================================

const bodyg = document.getElementById('body')
const btnTemaClaro = document.getElementById('btnTemaClaro')
const btnTemaEscuro = document.getElementById('btnTemaEscuro')

function alterarTema(tema){
    document.body.className = tema;
    localStorage.setItem('tema', tema)
}

const temaSalvo = localStorage.getItem('tema')
if(temaSalvo){
    document.body.className = temaSalvo;
}

btnTemaClaro.addEventListener('click', () => {
    alterarTema('claro')
})
btnTemaEscuro.addEventListener('click', () => {
    alterarTema('escuro')
})