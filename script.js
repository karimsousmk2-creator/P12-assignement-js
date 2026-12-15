
//je defini les parametres

const folderName = "smartphones";
let products;
 let container = document.querySelector("#productsContainer");
 // je defini la fonction
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  
    //j'affiche la data en console 
  console.log(data);
  products = data.products;
  
   
   container.innerHTML="" 
//je parcours toutes les données du tableau avec les foreach et je recupere des donnees avec innerhtml
  products.forEach(product => {
    container.innerHTML += createProductCard(product);
  });
});
// je cree une fonction et une template pour cree une structure reutilisable dans laquel je vais inject des données du tableau
function createProductCard(product) {
let template =  `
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

    //je return la template pour qu'elle s'affcihe 
    return template;

}

