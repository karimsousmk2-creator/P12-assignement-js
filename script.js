
//je defini les parametres

const folderName = "smartphones";

let products;
const sortSelect = document.querySelector("#sort-products");
const radios = document.querySelectorAll('input[name="brand"]')



// je defini la fonction
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {

  //j'affiche la data en console 
  console.log(data);
  products = data.products;

  // j'affiche mes produits :
  createProductCard(products)
  trierParPrix(products)
  trierParMarque(products)
  trierParBarre (products)

  // je gere ma liste déroulante pour trier

  // on trie : je range le tri dans un tableau

  const productFilter = document.querySelector("#productsContainer")


});
// je cree une fonction et une template pour cree une structure reutilisable dans laquel je vais inject des données du tableau
function createProductCard(products) {
  let container = document.querySelector("#productsContainer");
  container.innerHTML = ""


  //je parcours toutes les données du tableau avec les foreach et je recupere des donnees avec innerhtml
  products.forEach(product => {



    let template = `
    <article class="product-card">
      <a href="product.html?id=${product.id}" class="product-link">
        <div class="product-image">
          <img src="${product.thumbnail}" alt="${product.title}, vue de face">
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <div class="product-info">
          <p class="product-brand">${product.brand}</p>
          <h3>${product.title}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-meta flex align-center space-between">
            <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
            <span class="product-stock">${product.stock} en stock</span>
          </div>
          <p class="product-price">${product.price} €</p>
        </div>
      </a>
    </article>
    `

    container.innerHTML += template;
  });


}

//je cree une fonction pour tirer mes produits 
function trierParPrix(products) {
  //j'ajt un ecouteur d'evenment 
  sortSelect.addEventListener("change", () => {
    const copie = [];

    products.forEach(item => {
      copie.push(item)

    })
    // je defini des conditions 
    if (sortSelect.value === "price-ascending") copie.sort((a, b) => a.price - b.price)
    if (sortSelect.value === "price-descending") copie.sort((a, b) => b.price - a.price)
    if (sortSelect.value === "rating-ascending") copie.sort((a, b) => a.rating - b.rating)
    if (sortSelect.value === "rating-descending") copie.sort((a, b) => b.rating - a.rating)
    if (sortSelect.value === "alphabetical") copie.sort((a, b) => a.title.localeCompare(b.title))

    createProductCard(copie)
    // je retourne la copie 
    return copie
  });
  }
// je cree une fonction pour trier les produits
  function  trierParMarque(products) {
    //je lui demande de parcourir toutes les donnees
      radios.forEach(radio => {
        
   // je met un ecouteur d'evenement pour detecter les changements 
        radio.addEventListener ("change",()=>{
          const copie = products.filter(item => item.brand === radio.value)
          createProductCard(copie);
        });
      
      })  
      function trierParBarre() {
        
  let prix = document.getElementById("max-price");
  prix.addEventListener("input", () => {
    //console.log(prix.value)
    let max = Number(prix.value);
    let produitFiltre = products.filter((p) => p.price <= max);
    afficheLesProduits(produitFiltre)
  })
}
    }
        // filtre par nom (pendant que le visiteur tape)
        
 




