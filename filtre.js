
//// Garde tous les téléphones chargés depuis le JSON pour éviter de refaire fetch à chaque clic
let tousLesProduits = [ ];
const productsContainer = document.querySelector("#productsContainer");
// Récupère tous les boutons radio des marques
const radiosMarque = document.querySelectorAll('input[name="brand"]');
// Va chercher le fichier JSON et transforme la réponse en données
fetch("data/smartphones/products.json")
    .then(res => res.json())
    .then(data => {
        // Stocke le tableau des produits dans notre variable
        tousLesProduits = data.products;
        // Stocke le tableau des produits dans notre variable
        afficherCartes(tousLesProduits)


    });

function filtrerParMarque() {
// Vérifie quelle marque est cochée et affiche uniquement les téléphones correspondants
    const radioCoche = document.querySelector('input[name="brand"]:checked');
    // Si aucune marque n'est cochée, on affiche toute la liste et on arrête la fonction
    if (!radioCoche) {
        afficherCartes(tousLesProduits);
        return;
    }
    // Récupère la valeur de la marque cochée
const marque = radioCoche.value;
// Crée un nouveau tableau avec seulement les produits de cette marque
const produitsFiltres = tousLesProduits.filter(p => p.brand === marque);
afficherCartes(produitsFiltres);}
// Ajoute un écouteur sur chaque bouton radio pour relancer le filtre dès qu'il change
    radiosMarque.forEach(radios => {
        radios.addEventListener("change", filtrerParMarque);
})
// Vide le conteneur puis génère une carte HTML pour chaque téléphone de la liste
        function afficherCartes(liste) {
            // Efface les cartes précédentes pour ne pas les afficher en double
            productsContainer.innerHTML = ""
// Boucle sur chaque produit "p" et ajoute = son bloc HTML dans le conteneur
            liste.forEach(p => {

                productsContainer.innerHTML = `
        
            <article class="product-card">
             <a href="product.html?id=${p.id}" class="product-link">
            <div class="product-image">
              <img src="${p.thumbnail}"alt="${p.title}, vue de face">


            </div>
            <div class="product-info">
              <p class="product-brand">${p.brand}</p>
              <h3>${p.title}</h3>
              <p class="product-description">${p.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> 2,83</span>
                <span class="product-stock">25 en stock</span>
              </div>
              <p class="product-price">${p.price} €</p>
            </div>
          </a>
          </article>
            `})}
            
          
          
            
    
            



