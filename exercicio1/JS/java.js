// Pegando os elementos da página
const campo = document.getElementById("campoTarefa");
const botaoAdicionar = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");
const aviso = document.getElementById("aviso");
const contador = document.getElementById("contador");

// Atualiza o texto do contador (ex: "3 tarefas")
function atualizarContador() {
  const total = lista.children.length;

  if (total === 1) {
    contador.textContent = "1 tarefa";
  } else {
    contador.textContent = total + " tarefas";
  }
}

// Função chamada ao clicar em Adicionar
function adicionarTarefa() {
  const texto = campo.value.trim();

  // Se o campo estiver vazio, mostra aviso e para
  if (texto === "") {
    aviso.textContent = "Digite uma tarefa antes de adicionar!";
    return;
  }

  // Limpa o aviso
  aviso.textContent = "";

  // Cria o item da lista
  const item = document.createElement("li");
  item.textContent = texto;

  // Cria o botão Remover
  const botaoRemover = document.createElement("button");
  botaoRemover.textContent = "Remover";

  // Ao clicar em Remover, tira só este item
  botaoRemover.onclick = function () {
    lista.removeChild(item);
    atualizarContador();
  };

  // Coloca o botão dentro do item e o item dentro da lista
  item.appendChild(botaoRemover);
  lista.appendChild(item);

  // Limpa o campo e atualiza o contador
  campo.value = "";
  atualizarContador();
}

// Liga o botão à função
botaoAdicionar.onclick = adicionarTarefa;