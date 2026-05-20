let localities=[
  {
    "id": 1,
    "nome": "Positano",
    "paese": "Italia",
    "descrizione": "Una splendida località balneare arroccata sulla Costiera Amalfitana, celebre per le sue case colorate che scendono a picco sul mare.",
    "url_foto": "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 2,
    "nome": "Kyoto",
    "paese": "Giappone",
    "descrizione": "Famosa per i suoi millenari templi buddisti, i giardini, i santuari scintoisti e le tradizionali case di legno delle geishe.",
    "url_foto": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 3,
    "nome": "Santorini",
    "paese": "Grecia",
    "descrizione": "Isola delle Cicladi vulcanica e super romantica, caratterizzata dalle celebri case bianche con i tetti a cupola blu.",
    "url_foto": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 4,
    "nome": "Machu Picchu",
    "paese": "Perù",
    "descrizione": "L'antica cittadella inca arroccata sulle montagne delle Ande, sospesa tra storia e nuvole.",
    "url_foto": "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 5,
    "nome": "Parigi",
    "paese": "Francia",
    "descrizione": "La città dell'amore, dell'arte e della moda, famosa in tutto il mondo per la Tour Eiffel e il Museo del Louvre.",
    "url_foto": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 6,
    "nome": "Bora Bora",
    "paese": "Polinesia Francese",
    "descrizione": "Una piccola isola del Pacifico meridionale nota per la sua laguna turchese protetta dalla barriera corallina e i bungalow sull'acqua.",
    "url_foto": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 7,
    "nome": "Petra",
    "paese": "Giordania",
    "descrizione": "Il famoso sito archeologico nel deserto sud-occidentale della Giordania, con la celebre facciata del Tesoro scavata nella roccia rosa.",
    "url_foto": "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 8,
    "nome": "Reykjavík",
    "paese": "Islanda",
    "descrizione": "La capitale costiera dell'Islanda, punto di partenza perfetto per esplorare geyser, cascate e ammirare l'aurora boreale.",
    "url_foto": "https://gti.images.tshiftcdn.com/10724383/x/0/guida-completa-all-islanda-a-dicembre-23.jpg?ixlib=php-3.3.0&w=883"
  },
  {
    "id": 9,
    "nome": "New York City",
    "paese": "Stati Uniti",
    "descrizione": "La 'Grande Mela', una metropoli vibrante famosa per Times Square, Central Park e lo skyline dominato dall'Empire State Building.",
    "url_foto": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 10,
    "nome": "Città del Capo",
    "paese": "Sudafrica",
    "descrizione": "Una spettacolare città portuale dominata dalla Table Mountain, dove l'oceano incontra la natura selvaggia.",
    "url_foto": "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80"
  }
]




// SWIPER Header

// const { createElement } = require("react");

const heroSwiper = new Swiper('.hero-swiper', {
  // Optional parameters
//   
  loop: true,
  autoplay: {
    delay: 3000, 
    disableOnInteraction: false,
  },

  // If we need pagination
  pagination: {
    el: '.hero-swiper .swiper-pagination',
     clickable: true,
  },

  
});
// Mete famose
let swiperWrapper= document.querySelector("#wrapper");
function assignLocalities(){
  localities.forEach((locality)=>{
    let div=document.createElement("div");
    div.classList.add("swiper-slide");
    div.innerHTML= `  
                            <a class="anchor-swiper" href="">
                                <img src="${locality.url_foto}" />
                                <h4 class="text-center">${locality.nome}</h4>
                            </a>
                      
                            
                            `
    swiperWrapper.appendChild(div);
  })
}

assignLocalities();

// Puntino su mappa

let wrapperWorld=document.querySelector("#wrapperWorld");


let div= document.createElement("div");
  div.classList.add("dot","dot-none");
  wrapperWorld.appendChild(div);

wrapperWorld.addEventListener(("click"),(e)=>{
  div.classList.remove("dot-none")
  let point= wrapperWorld.getBoundingClientRect();
  
  let x= e.clientX- point.left;
  let y= e.clientY- point.top;
  
  
  div.style.left = x +"px";
  div.style.top= y+"px";
  
})








// SWIPER 2

    var gallerySwiper = new Swiper(".mySwiper", {
      effect: "coverflow",
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      },
      pagination: {
        el: ".mySwiper .swiper-pagination",
     clickable: true,

      },
    });
  

   
