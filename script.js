// 1

let titulo = document.getElementById("titulo");

let botao1 = document.getElementById("botao1");

botao1.addEventListener("click", function () {
  titulo.innerHTML = "Bem vindo DOM!";
});

// 2

let body1 = document.getElementById("body");

let botao2 = document.getElementById("botao2");

let botao3 = document.getElementById("botao3");

botao2.addEventListener("click", function () {
  body.style.backgroundColor = "blue";
});

botao3.addEventListener("click", function () {
  body.style.backgroundColor = "white";
});

// 3

let paragrafo = document.getElementById("paragrafo");

botao4.addEventListener("click", function () {
  paragrafo.style.fontSize = "30px";
});

// 4

let paragrafo4 = document.getElementById("paragrafo4");

let botao5 = document.getElementById("botao5");

botao5.addEventListener("click", function () {
  if (paragrafo4.style.display === "none") {
    paragrafo4.display = "block";
  } else {
    paragrafo4.style.display = "none";
  }
});

// 5

let botao6 = document.getElementById("botao6");

botao6.addEventListener("click", function () {
  alert("Botão pressionado!");
});

// 6

let input1 = document.getElementById("input1");

let botao7 = document.getElementById("botao7");

let paragrafo6 = document.getElementById("paragrafo6");

botao7.addEventListener("click", function () {
  paragrafo6.innerText = input1.value;
});

// 7

let botao8 = document.getElementById("botao8");
let lista7 = document.getElementById("lista7");

botao8.addEventListener("click", function () {
  let itemAdionar = document.createElement("li");

  itemAdionar.textContent = "Morango";

  lista7.appendChild(itemAdionar);
});

// 8

let body = document.getElementById("body");

let botaoVerde = document.getElementById("botaoVerde");

let botaoVermelho = document.getElementById("botaoVermelho");

let botaoAmarelo = document.getElementById("botaoAmarelo");

botaoVerde.addEventListener("click", function () {
  body.style.backgroundColor = "green";
});
botaoVermelho.addEventListener("click", function () {
  body.style.backgroundColor = "red";
});
botaoAmarelo.addEventListener("click", function () {
  body.style.backgroundColor = "yellow";
});

// 9

let contador = 0;

function aumentar() {
  contador++;

  document.getElementById("numero").innerText = contador;
}

// 10

let imagem = document.getElementById("imagem");

let botao9 = document.getElementById("botao9");

let botao10 = document.getElementById("botao10");

botao9.addEventListener("click", function () {
  imagem.style.display = "none";
});
botao10.addEventListener("click", function () {
  imagem.style.display = "block";
});

// 11

let nomeInput = document.getElementById("nome");

let idadeInput = document.getElementById("idade");

let botao11 = document.getElementById("botao11");

let paragrafo7 = document.getElementById("paragrafo7");

botao11.addEventListener("click", function () {
  let nome = nomeInput.value;
  let idade = idadeInput.value;

  paragrafo7.innerHTML = "Nome:" + nome + " e Idade:" + idade;
});

// 12

let paragrafo1 = document.getElementById("paragrafo1");

let paragrafo2 = document.getElementById("paragrafo2");

let paragrafo3 = document.getElementById("paragrafo3");

let botao12 = document.getElementById("botao12");

botao12.addEventListener("click", function () {
  paragrafo1.style.color = "green";
  paragrafo2.style.color = "green";
  paragrafo3.style.color = "green";
});

// 13

function atualizarRelogio() {
  let agora = new Date();

  let horas = String(agora.getHours()).padStart(2, "0");
  let minutos = String(agora.getMinutes()).padStart(2, "0");
  let segundos = String(agora.getSeconds()).padStart(2, "0");

  document.getElementById(
    "relogio"
  ).innerText = `${horas}:${minutos}:${segundos}`;
}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();

// 14

let input2 = document.getElementById("input2");

let paragrafo8 = document.getElementById("paragrafo8");

input2.addEventListener("input", function () {
  let quantidade = input2.value.length;

  paragrafo8.innerHTML = "Caracteres: " + quantidade;
});

// 15
let lista = document.getElementById("lista15");

let input3 = document.getElementById("input3");
let botao13 = document.getElementById("botao13");

botao13.addEventListener("click", function () {
  if (input3.value.trim() !== "") {
    let novoItem = document.createElement("li");
    novoItem.innerText = input3.value;
    lista.appendChild(novoItem);
    input3.value = "";
  }
});
