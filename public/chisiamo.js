// SWIPER Header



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
  },});


//   About Us
let Pgs=[
    {name:"Ichigo Kurosaki",description:"Addetto accoglienza",url:"https://upload.wikimedia.org/wikipedia/it/a/a2/Ichigo_Kurosaki.png"},
    {name:"Vivi Orunitia",description:"Il mago dei viaggi",url:"https://cdn11.bigcommerce.com/s-kqbs9oimhc/images/stencil/1280x1280/products/3260/16780/FFIX_Vivi_01__30448.1757497106.jpg?c=1"},
    {name:"Light Yagami",description:"Addetto alle registrazioni",url:"https://www.bestmovie.it/wp-content/uploads/2025/01/death-note-anime.jpg"},
    {name:"Sans",description:"Addetto intrattenimento",url:"https://www.pockettactics.com/wp-content/sites/pockettactics/2022/05/sans-undertale.jpg"},
    {name:"Papyrus",description:"Cuoco",url:"https://i.redd.it/papyrus-drawing-v0-b0keget6kuxe1.jpg?width=340&format=pjpg&auto=webp&s=66f39faa44598df3f3aba0e83ec7f1129a338df6"},
]
let wrapper1=document.querySelector("#wrapper1")

function createDot(){
    Pgs.forEach((pg,i)=>{
       let div= document.createElement("div");
       div.classList.add("point");
       div.style.left=`${i*25}%`
       wrapper1.appendChild(div);
    })
}
createDot();


let wrapperUs=document.querySelector("#wrapperUs");
let plane=document.querySelector(".fa-plane");
let points=document.querySelectorAll(".point");
points.forEach((point,i)=>{
    point.addEventListener(("click"),()=>{
        plane.style.left=`${i*25}%`
        let pg=Pgs[i];
          wrapperUs.innerHTML=``
          let div=document.createElement("div");
          div.classList.add("card","card-us","my-5");
          div.style.width="18rem";
          div.innerHTML=`
            <img src="${pg.url}" class="card-img-top img-fluid" alt="${pg.name}">
                      <div class="card-body">
                          <h4 class="card-title">${pg.name}</h4>
                          <p class="card-text">${pg.description}</p>
                          
                      </div>
          `
          wrapperUs.appendChild(div);
        
        
    })
})



