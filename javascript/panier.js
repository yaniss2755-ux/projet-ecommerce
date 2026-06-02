// gestion du panier d'achat

// recuperer le panier depuis localStorage
function getPanier() {
    return JSON.parse(localStorage.getItem("panier")) || [];
}

// sauvegarder le panier
function sauvegarderPanier(panier) {
    localStorage.setItem("panier", JSON.stringify(panier));
    majCompteurPanier();
}

// ajouter un produit au panier
function ajouterAuPanier(id) {
    var panier = getPanier();
    var produit = null;

    // chercher le produit dans la liste
    for (var i = 0; i < listeProduits.length; i++) {
        if (listeProduits[i].id == id) {
            produit = listeProduits[i];
            break;
        }
    }

    if (produit == null) return;

    // verifier si deja dans le panier
    var dejaPresent = false;
    for (var j = 0; j < panier.length; j++) {
        if (panier[j].id == id) {
            panier[j].quantite++;
            dejaPresent = true;
            break;
        }
    }

    // sinon on l'ajoute
    if (!dejaPresent) {
        panier.push({
            id: produit.id,
            nom: produit.nom,
            prix: produit.prix,
            image: produit.image,
            quantite: 1
        });
    }

    sauvegarderPanier(panier);
    alert("✓ " + produit.nom + " ajouté au panier !");
}

// supprimer un article du panier
function supprimerDuPanier(id) {
    var panier = getPanier();
    var nouveau = [];
    for (var i = 0; i < panier.length; i++) {
        if (panier[i].id != id) {
            nouveau.push(panier[i]);
        }
    }
    sauvegarderPanier(nouveau);
    // recharger la page panier si on est dessus
    if (typeof afficherPanier === "function") {
        afficherPanier();
    }
}

// changer la quantite
function changerQuantite(id, delta) {
    var panier = getPanier();
    for (var i = 0; i < panier.length; i++) {
        if (panier[i].id == id) {
            panier[i].quantite += delta;
            if (panier[i].quantite <= 0) {
                panier.splice(i, 1);
            }
            break;
        }
    }
    sauvegarderPanier(panier);
    if (typeof afficherPanier === "function") {
        afficherPanier();
    }
}

// calculer le total
function getTotal() {
    var panier = getPanier();
    var total = 0;
    for (var i = 0; i < panier.length; i++) {
        total += panier[i].prix * panier[i].quantite;
    }
    return total;
}

// mettre a jour le compteur dans le menu
function majCompteurPanier() {
    var panier = getPanier();
    var nbArticles = 0;
    for (var i = 0; i < panier.length; i++) {
        nbArticles += panier[i].quantite;
    }
    var compteur = document.getElementById("compteurPanier");
    if (compteur) {
        compteur.textContent = nbArticles;
        if (nbArticles > 0) {
            compteur.style.display = "inline-block";
        } else {
            compteur.style.display = "none";
        }
    }
}
