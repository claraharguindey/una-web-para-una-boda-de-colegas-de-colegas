let currentSlide = 0;
const totalSlides = 5;

const audios = {
  keny: new Audio("./sonidos/keny.mp3"),
  bichillo: new Audio("./sonidos/bichillo.mp3"),
  ichooseyou: new Audio("./sonidos/ichooseyou.mp3"),
  blancoguapo: new Audio("./sonidos/blancoguapo.mp3"),
  caricari: new Audio("./sonidos/caricari.mp3"),
  noteaguanto: new Audio("./sonidos/noteaguanto.mp3"),
  eltelefono: new Audio("./sonidos/eltelefono.mp3"),
  limpiar: new Audio("./sonidos/limpiar.mp3"),
};

const stopOthers = (current) => {
  Object.values(audios).forEach((audio) => {
    if (audio !== current) {
      audio.pause();
      audio.currentTime = 0;
    }
  });
};

Object.keys(audios).forEach((key) => {
  document.querySelector(`#${key}`)?.addEventListener("click", () => {
    const audio = audios[key];
    audio.paused ? (stopOthers(audio), audio.play()) : audio.pause();
  });
});

function updateCarousel() {
  const slides = document.getElementById("carouselSlides");
  const dots = document.querySelectorAll(".carousel-dot");

  if (slides) {
    slides.style.transform = `translateX(-${currentSlide * 20}%)`;
  }

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
}

function previousSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateCarousel();
}

function goToSlide(slideIndex) {
  currentSlide = slideIndex;
  updateCarousel();
}

function goToPage2() {
  document.body.innerHTML = getPage2Content();
  initializePage2Audio();
}

function getPage2Content() {
  return `
    <div class="navigation">
      <a href="#" class="nav-button" onclick="location.reload()">volver</a>
    </div>
    <h1>Alberto & Patri <br> 05/09/25</h1>
    
    <div class="main-content">
      <div class="buttons-container-page2">
        <div class="button-wrapper" data-sound="ichooseyou">
          <div class="button-background" style="background-color: red;"></div>
          <button class="sound-button" id="ichooseyou">I CHOOSE YOU</button>
        </div>
        
        <div class="button-wrapper" data-sound="blancoguapo">
          <div class="button-background" style="background-color: #83f52c;"></div>
          <button class="sound-button" id="blancoguapo">BLANCO GUAPO</button>
        </div>
        
        <div class="button-wrapper" data-sound="caricari">
          <div class="button-background" style="background-color: blue;"></div>
          <button class="sound-button" id="caricari">CARI CARI</button>
        </div>
        
        <div class="button-wrapper" data-sound="noteaguanto">
          <div class="button-background" style="background-color: yellow;"></div>
          <button class="sound-button" id="noteaguanto">NO TE AGUANTO</button>
        </div>
        
        <div class="button-wrapper" data-sound="eltelefono">
          <div class="button-background" style="background-color: fuchsia;"></div>
          <button class="sound-button" id="eltelefono">EL TELÉFONO</button>
        </div>
        
        <div class="button-wrapper" data-sound="limpiar">
          <div class="button-background" style="background-color: black;"></div>
          <button class="sound-button" id="limpiar">LIMPIAR</button>
        </div>
      </div>
    </div>
    <style>
      .buttons-container-page2 {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
        justify-items: center;
        align-items: center;
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
      }
      @media (max-width: 768px) {
        .buttons-container-page2 {
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
      }
      @media (max-width: 480px) {
        .buttons-container-page2 {
          grid-template-columns: 1fr;
          gap: 15px;
        }
      }
    </style>
  `;
}

// Función para inicializar los event listeners de la página 2
function initializePage2Audio() {
  const page2Sounds = [
    "ichooseyou",
    "blancoguapo",
    "caricari",
    "noteaguanto",
    "eltelefono",
    "limpiar",
  ];

  page2Sounds.forEach((key) => {
    document.querySelector(`#${key}`)?.addEventListener("click", () => {
      const audio = audios[key];
      if (audio) {
        audio.paused ? (stopOthers(audio), audio.play()) : audio.pause();
      }
    });
  });
}

setInterval(() => {
  if (document.getElementById("carouselSlides")) {
    nextSlide();
  }
}, 4000);
