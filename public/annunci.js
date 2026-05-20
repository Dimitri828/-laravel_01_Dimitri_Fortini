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
  },});

fetch("/annunci.json").then((response)=>response.json()).then((data)=>{


    data.sort((a,b)=> a.spesa_ipotetica_settimana_euro -b.spesa_ipotetica_settimana_euro);

    // showcards
    let wrapper= document.querySelector("#wrapper")
    function showCards(array){
        wrapper.innerHTML=``
        array.forEach((announce,i)=>{
            let div=document.createElement("div");
            div.classList.add("card-announce","d-flex","justify-content-between","my-2")
            div.innerHTML=`
                
                        <img src="${announce.url}" alt="${announce.nome}" class="img-fluid">
                        <div class="align-self-center mx-1">
                            <h4 class="text-center">${announce.nome.toUpperCase()}</h4>
                            <p class="lead text-center">${announce.descrizione}</p>
                            <p class="lead text-center">${announce.spesa_ipotetica_settimana_euro}€</p>
                            
                        </div>
                        <button class="btn btn-custom align-self-center">Prenota</button>
                      
            `

            wrapper.appendChild(div);
        })
    }
    showCards(data);
    
    //   Filtered by price

    let priceInput=document.querySelector("#priceInput");
    let priceValue=document.querySelector("#priceValue");
    let selectedPrice=+priceInput.value;
    let priceBtn=document.querySelector(".price-btn");
    priceValue.textContent=selectedPrice;
    function setPriceInput(array){
        let prices=array.map((annunounce)=> +annunounce.spesa_ipotetica_settimana_euro);
        prices.sort((a,b)=>a-b);
        let maxPrice= Math.ceil(prices.pop());
        priceInput.max=maxPrice;
        if (selectedPrice>maxPrice) {
            selectedPrice=maxPrice;
        }
        
        priceInput.value = maxPrice;
        priceValue.innerHTML= maxPrice
    }
    setPriceInput(data);

    priceInput.addEventListener("input", () => {
    selectedPrice = +priceInput.value;
    priceValue.innerHTML = selectedPrice;
    });
    
    
    function filteredByPrice(array){
        let filtered= array.filter((announce) => +announce.spesa_ipotetica_settimana_euro <= selectedPrice);
        showCards(filtered);
        
    }
    
    priceBtn.addEventListener("click", () => {
    filteredByPrice(data);
    });
    
})
