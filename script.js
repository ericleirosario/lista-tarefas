let listElement = document.querySelector("#task-list");
let inputElement = document.querySelector("#task-form input");
let formElement = document.querySelector("#task-form");
let buttonElement = document.querySelector("#task-form button");
let tarefas = [];

function redenrizarTarefas() {
  listElement.innerHTML = "";
  tarefas.map((tarefa) => {
    let liElement = document.createElement("li");
    let tarefaText = document.createTextNode(tarefa);

    liElement.appendChild(tarefaText);
    listElement.appendChild(liElement);
  });
}


function adicionarTarefa(event) {
  event.preventDefault(); // impede recarregamento da página
  if (inputElement.value.trim() === "") {
    alert("Digite alguma tarefa!");
    return;
  }

  let novaTarefa = inputElement.value;

  tarefas.push(novaTarefa);

  console.log(tarefas);
  inputElement.value = "";

  redenrizarTarefas();
}

formElement.addEventListener("submit", adicionarTarefa);
