const buscaNome = document.getElementById("buscaNome");
const buscaData = document.getElementById("buscaData");
const galeria = document.querySelector(".galeria");

function filtrar() {
  const nomeValor = buscaNome.value.toLowerCase();
  const dataValor = buscaData.value;
  const fotos = document.querySelectorAll(".foto");

  fotos.forEach(foto => {
    const nome = foto.dataset.nome.toLowerCase();
    const data = foto.dataset.data;

    const matchNome = nome.includes(nomeValor);
    const matchData = dataValor === "" || data === dataValor;

    foto.style.display = (matchNome && matchData) ? "block" : "none";
  });
}

buscaNome.addEventListener("input", filtrar);
buscaData.addEventListener("change", filtrar);

/* ADICIONAR FOTO */
function adicionarFoto() {
  const file = document.getElementById("inputImagem").files[0];
  const nome = document.getElementById("inputNome").value;
  const data = document.getElementById("inputData").value;

  if (!file || !nome || !data) {
    alert("Preencha tudo!");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e) {
    const article = document.createElement("article");
    article.classList.add("foto");
    article.dataset.nome = nome.toLowerCase();
    article.dataset.data = data;

    article.innerHTML = `
      <img src="${e.target.result}" onclick="abrirLightbox(this.src)">
      <p>${nome} - ${data.split("-").reverse().join("/")}</p>
    `;

    galeria.appendChild(article);
  };

  reader.readAsDataURL(file);
}

/* LIGHTBOX */
function abrirLightbox(src) {
  document.getElementById("imgGrande").src = src;
  document.getElementById("lightbox").style.display = "flex";
}

function fecharLightbox() {
  document.getElementById("lightbox").style.display = "none";
}