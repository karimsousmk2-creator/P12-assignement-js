
const params = new URLSearchParams(document.location.search)
const productId = params.get("id")
const folderName = "smartphones";
let products;
let container = document.querySelector("#info");
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
     container.innerHTML="" 
// chercher le bon telephone
  products.forEach(product => {
    //je donne une condition (si lproduct.id == productId alors on affiche le product)
    if (product.id == productId)
    container.innerHTML = afficheProductCard(product)})

   

})  
// je cree une fonction avec un template pour cree une structure reutilisable dans laquel je vais inject des données du tableau 
function afficheProductCard(product){
    let template = `<article class="product-layout" aria-labelledby="product-title">
      <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${product.thumbnail}" alt="${product.title}, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${product.images[0]} alt="${product.title}, vue 1">
          <img src="${product.images[1]}" alt="${product.title}, vue 2">
          <img src="${product.images[2]}" alt="${product.title}, vue 3">
        </div>
      </section>

      <section class="product-summary" id="smartphone">
        <p class="product-brand">${product.brand}</p>
        <h1 id="product-title">${product.title}</h1>

        <div class="product-rating" aria-label="Note : ${product.racing}">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${product.racing}/span>
        </div>

        <p class="product-price">${product.price};€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${product.stock}</p>
        <p class="product-short-description">${product.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : 121</p>
      </section>
    </article>`
// je return la template pour quelle s'affiche 
return template}