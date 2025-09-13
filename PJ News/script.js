/*Imagens e titulos das imagens da agina inicial*/

document.addEventListener("DOMContentLoaded", () => {
  const noticias = [
    {
      imagem: "img/edificio-JK.png",
      titulo: "Famoso predio de BH vira palco de trama judicial",
      subtitulo: "Ministerio Público processa Edificio JK",
      link: "edificioJK.html",
      classImagem: "img-grande"
      
    },
    {
      imagem: "img/sampaoli.png",
      titulo: "Atlético-MG conta com a experiência de Jorge Sampaoli para se reerguer",
      subtitulo: "O momento é crucial para melhorar a performance coletiva e salvar a temporada",
      link: "atleticoMG.html",
      classImagem:"img-media"
    
    },
    {
      imagem: "img/download.jpg",
      titulo: "Primeira Turma do STF forma maioria para condenar Bolsonaro por todos os crimes da Trama Golpista",
      subtitulo: "Cármem Lúcia acompanhou Moraes e Dino e considerou o ex-presidente culpado por dolpe de Estado.",
      link:"bolsonaro.html",
      classImagem:"img-pequena"
    
    }
  ];

  const galeria = document.getElementById("galeria-noticias");
  noticias.forEach(noticia => {
    const card = document.createElement("div");
    card.className = "noticia-card";
    card.innerHTML = `
    <a href="${noticia.link}" class="link-noticia">
      <img src="${noticia.imagem}" alt="${noticia.titulo}" class="${noticia.classImagem}">
      <div class="legenda">
        <h3>${noticia.titulo}</h3>
        <p>${noticia.subtitulo}</p>
      </div>
    </a>
  `;
    galeria.appendChild(card);
  });

});
document.addEventListener("DOMContentLoaded", () => {
  // Cabeçalho
  fetch("header.html")
    .then(res => res.text())
    .then(data => {
      document.body.insertAdjacentHTML("afterbegin", data);
    });

  // Rodapé
  fetch("footer.html")
    .then(res => res.text())
    .then(data => {
      document.body.insertAdjacentHTML("beforeend", data);
    });

  // Anúncios
  fetch("anuncios.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("anuncios-container").innerHTML = data;
    });
});
fetch("noticias.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("noticias-container").innerHTML = data;
  });
