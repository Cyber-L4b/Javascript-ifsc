class Nota {
  constructor(id, titulo, conteudo) {
    this.id = id;
    this.titulo = titulo;
    this.conteudo = conteudo;
  }
}

const CHAVE_STORAGE = "bloco_de_notas_dados";

let notas = [];
let notaSelecionadaId = null;

const listaNotasEl = document.getElementById("lista-notas");
const tituloInput = document.getElementById("titulo-nota");
const conteudoInput = document.getElementById("conteudo-nota");
const btnNova = document.getElementById("btn-nova");
const btnSalvar = document.getElementById("btn-salvar");
const btnExcluir = document.getElementById("btn-excluir");

function carregarNotas() {
  const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);

  if (dadosSalvos) {p
    const listaConvertida = JSON.parse(dadosSalvos);
    notas = listaConvertida.map(
      (item) => new Nota(item.id, item.titulo, item.conteudo)
    );
  } else {
    notas = [];
  }
}

function salvarNoStorage() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(notas));
}

function renderizarLista() {
  listaNotasEl.innerHTML = "";

  if (notas.length === 0) {
    listaNotasEl.innerHTML = '<li class="lista-vazia">Nenhuma nota cadastrada.</li>';
    return;
  }

  notas.forEach((nota) => {
    const li = document.createElement("li");
    li.classList.add("nota-item");

    if (nota.id === notaSelecionadaId) {
      li.classList.add("ativa");
    }

    li.innerHTML = `
      <h4>${nota.titulo}</h4>
      <p>${nota.conteudo || "Sem conteúdo..."}</p>
    `;

    li.addEventListener("click", () => abrirNota(nota.id));

    listaNotasEl.appendChild(li);
  });
}

function abrirNota(id) {
  const nota = notas.find((item) => item.id === id);
  if (!nota) return;

  notaSelecionadaId = nota.id;
  tituloInput.value = nota.titulo;
  conteudoInput.value = nota.conteudo;

  btnExcluir.style.display = "inline-block";
  renderizarLista();
}

function novaNota() {
  notaSelecionadaId = null;
  tituloInput.value = "";
  conteudoInput.value = "";
  btnExcluir.style.display = "none";
  tituloInput.focus();
  renderizarLista();
}

function salvarNota() {
  const titulo = tituloInput.value.trim();
  const conteudo = conteudoInput.value.trim();

  if (!titulo) {
    alert("Por favor, digite um título para a nota.");
    tituloInput.focus();
    return;
  }

  if (notaSelecionadaId === null) {
    const nova = new Nota(Date.now(), titulo, conteudo);
    notas.unshift(nova); 
    notaSelecionadaId = nova.id;
  } else {
    const notaExistente = notas.find((item) => item.id === notaSelecionadaId);
    if (notaExistente) {
      notaExistente.titulo = titulo;
      notaExistente.conteudo = conteudo;
    }
  }

  salvarNoStorage();
  renderizarLista();
  btnExcluir.style.display = "inline-block";
}

function excluirNota() {
  if (notaSelecionadaId === null) return;

  const confirmou = confirm("Tem certeza que deseja excluir esta nota?");

  if (confirmou) {
    notas = notas.filter((item) => item.id !== notaSelecionadaId);
    salvarNoStorage();
    novaNota(); 
  }
}

btnNova.addEventListener("click", novaNota);
btnSalvar.addEventListener("click", salvarNota);
btnExcluir.addEventListener("click", excluirNota);

carregarNotas();
renderizarLista();