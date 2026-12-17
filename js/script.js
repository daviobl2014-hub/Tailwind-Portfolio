// Menu Header
const elemHeader = document.querySelector("header");
const elemMenu = document.querySelector(".js-menu");

elemMenu.addEventListener("click", () => {
  const barras = elemMenu.querySelectorAll("div");
  const barraCima = barras[0];
  const barraBaixo = barras[1];

  elemHeader.classList.toggle("grid-rows-[3.75rem_1fr]");
  elemHeader.classList.toggle("h-screen");

  barraCima.classList.toggle("rotate-45");
  barraCima.classList.toggle("translate-y-[0.28125rem]");
  barraBaixo.classList.toggle("-rotate-45");
  barraBaixo.classList.toggle("translate-y-[-0.28125rem]");
});

// Fechar menu ao clicar num Link

const elemsLinkMenu = document.querySelectorAll(".js-link-menu");

elemsLinkMenu.forEach((elemlink) => {
  elemlink.addEventListener("click", (evento) => {
    if (elemHeader.classList.contains("h-screen")) {
      evento.preventDefault(); // não deixa o link rolar agora

      elemMenu.click();

      const destino = document.querySelector(elemlink.getAttribute("href"));

      setTimeout(() => {
        destino.scrollIntoView();
      }, 200);
    }
  });
});

// Personalização Bolinhas
const elemImgHero = document.querySelector(".js-img-hero");
const elemTextoPersonalizacao = document.querySelector(".js-texto-cor");
const elemsBolinha = document.querySelectorAll(".js-bolinha");
const elemsModo = document.querySelectorAll(".js-modo");
const elemBotoesModo = document.querySelector(".js-botoes-modo");

// As duas escolhas que o Js precisa lembrar

let bolinhaAtiva = elemsBolinha[0]; //começa no Davi
let modoAtivo = "desktop"; // começa no desktop

// Colocar a imagem certa, olhando as duas escolhas

function atualizarImagem() {
  const texto = bolinhaAtiva.getAttribute("data-texto");
  const imagemDesktop = bolinhaAtiva.getAttribute("data-imagem");
  const imagemMobile = bolinhaAtiva.getAttribute("data-imagem-mobile");

  if (imagemMobile === null) {
    // Sem versão mobile (Davi): esconde os botões e mostra o desktop
    elemBotoesModo.classList.add("hidden");
    elemBotoesModo.classList.remove("flex");
    elemImgHero.src = imagemDesktop;
  } else {
    // Tem versão mobile: mostra os botões e respeita o modo escolhido
    elemBotoesModo.classList.remove("hidden");
    elemBotoesModo.classList.add("flex");

    // Escolher a imagem conforme o modo (desktop ou mobile)
    if (modoAtivo === "desktop") {
      elemImgHero.src = imagemDesktop;
    } else {
      elemImgHero.src = imagemMobile;
    }
  }

  elemImgHero.alt = texto;
  elemTextoPersonalizacao.innerText = texto;
}

elemsBolinha.forEach((elemBolinha) => {
  elemBolinha.addEventListener("click", () => {
    // Reset: todas as bolinhas com borda cinza claro
    elemsBolinha.forEach((elem) => {
      elem.classList.remove("border-gray-800");
      elem.classList.add("border-gray-200");
    });

    // Colocar a borda cinza no elemento selecionado

    elemBolinha.classList.add("border-gray-800");
    elemBolinha.classList.remove("border-gray-200");

    bolinhaAtiva = elemBolinha; // guarda a escolha
    atualizarImagem();
  });
});

// CLique nos botões Desktop/Mobile
elemsModo.forEach((elemModo) => {
  elemModo.addEventListener("click", () => {
    elemsModo.forEach((elem) => {
      elem.classList.remove("border-gray-800");
      elem.classList.add("border-gray-200");
    });
    elemModo.classList.add("border-gray-800");
    elemModo.classList.remove("border-gray-200");

    modoAtivo = elemModo.getAttribute("data-modo"); // guarda a escolha
    atualizarImagem();
  });
});
