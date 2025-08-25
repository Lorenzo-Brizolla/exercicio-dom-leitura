console.log("Seletores Simples!");

//Acesse e imprima o conteúdo do título principal (id="titulo-pagina").
const titulo_principal = document.getElementById("titulo-pagina");
console.log("Título principal:", titulo_principal);

//Acesse a descrição abaixo do título usando a classe.
const subtitulo = document.getElementsByClassName("subtitulo");
console.log("Subtitulo:", subtitulo);

//Acesse o elemento #modulo-1 usando getElementById.
const modulo_1 = document.getElementById("modulo-1");
console.log("Módulo 1:", modulo_1);

//Liste todos os elementos com a classe .tarefa usando getElementsByClassName.
const classes = document.getElementsByClassName("tarefa");
console.log("Elementos de tarefa:", classes);

//Conte quantos <li> existem no total usando getElementsByTagName.
const todosLI = document.getElementsByTagName("li");
console.log("Todos os li:", todosLI);

console.log("querySelector / querySelectorAll");

//cesse o primeiro item da lista do Módulo 1 com querySelector.
const pItemLista = document.querySelector("li");
console.log("Primeiro li:", pItemLista);

//Acesse a tarefa com a classe .importante no Módulo 2.
const tImportante = document.querySelectorAll("#modulo-2 .importante");
console.log("Tarefa Importante 2", tImportante);

//Acesse o <span> da tarefa "Funções".
const sFuncoes = document.querySelector("#modulo-2 .importante span");
console.log("Tag span de Funções:", sFuncoes);

//Liste o conteúdo dos títulos (<h2>) de cada módulo.
const contH2 = document.querySelectorAll("h2");
console.log("Conteúdo de h2 de cada módulo:", contH2);

console.log("innerText, textContent, innerHTML");

//Pegue a tarefa com a classe .importante e compare os três:
const compImportante = document.querySelector(".importante");
console.log(compImportante.innerText);
console.log(compImportante.innerHTML);
console.log(compImportante.textContent);

//Pegue #modulo-1, conte as tarefas e imprima o conteúdo de cada uma com forEach. 
const tarefasModulo_1 = modulo_1.getElementsByClassName("tarefa");
const TarefasArray = Array.from(tarefasModulo_1);
TarefasArray.forEach((element) => console.log("Tarefas módulo 1:",element.innerText));

//Faça o mesmo com #modulo-2, mas usando querySelectorAll.
const tarefasModulo_2 = document.querySelectorAll("#modulo-2 .tarefa");
for (const element of tarefasModulo_2) {
    console.log("Tarefas módulo 2:",element.innerText);
    
}

//Liste os textos de todos os elementos .tag em um array:

const tags = document.querySelectorAll(".tag");
const textos = Array.from(tags)
  .slice()
  .map((el) => el.innerText);
console.log(textos);

//Conte quantas tarefas estão com os status:
let pendente = 0;
let visto = 0;
let bloqueado = 0;

for (const value of textos) {
  if (value == "pendente") {
    pendente = pendente + 1;
  } else if (value == "visto") {
    visto = visto + 1;
  } else if (value == "bloqueado") {
    bloqueado = bloqueado + 1;
  }
}

console.log("Pendentes:", pendente);
console.log("Vistos:", visto);
console.log("Bloqueados:", bloqueado);

//Monte uma lista com formato:

const todasAsTarefas = document.querySelectorAll(".tarefa");

todasAsTarefas.forEach(function (tarefaElement) {
  const textoStatus = tarefaElement.querySelector(".tag").innerText;
  const textoCompleto = tarefaElement.innerText;
  const nomeTarefa = textoCompleto.replace(textoStatus, '');
  console.log(`Tarefa: ${nomeTarefa}- Status: ${textoStatus}`);  
});
