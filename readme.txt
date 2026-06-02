========================================
  AzazgaStore PC — Site E-commerce
  Projet Web — 2ème Année Informatique
========================================

DESCRIPTION DU SITE :
----------------------
AzazgaStore PC est un mini site e-commerce de produits informatiques
réalisé avec HTML, CSS et JavaScript.
Le site permet de consulter des produits, les ajouter au panier,
se connecter/inscrire et passer une commande.

STRUCTURE DU PROJET :
----------------------
Nom1_Nom2_Nom3/
│
├── index.html              --> Page d'accueil
├── readme.txt              --> Ce fichier
│
├── content/
│   ├── produits.html       --> Catalogue des produits
│   ├── panier.html         --> Page du panier
│   ├── commande.html       --> Formulaire de commande
│   ├── connexion.html      --> Page de connexion
│   └── inscription.html    --> Page d'inscription
│
├── style/
│   ├── style.css           --> Style général + navbar
│   ├── index.css           --> Styles de la page d'accueil
│   ├── produits.css        --> Styles de la page produits
│   ├── panier.css          --> Styles du panier
│   ├── commande.css        --> Styles de la commande
│   └── formulaires.css     --> Styles des formulaires
│
├── javascript/
│   ├── produits.js         --> Données des produits (tableau JS)
│   ├── auth.js             --> Connexion et inscription
│   └── panier.js           --> Gestion du panier
│
└── images/                 --> Dossier pour les images locales

INSTRUCTIONS D'UTILISATION :
------------------------------
1. Ouvrir index.html dans un navigateur (Chrome, Firefox...)
2. Naviguer entre les pages via le menu en haut
3. Cliquer sur un produit pour voir ses détails
4. Ajouter des produits au panier
5. Aller dans "Commande" pour finaliser l'achat

Pour tester la connexion :
   Email    : admin@techstore.dz
   Mot de passe : Admin123!

FONCTIONNALITES JAVASCRIPT :
------------------------------

produits.js :
  - Tableau listeProduits[] avec 12 produits informatiques
  - Chaque produit a : id, nom, categorie, prix, description, image

auth.js :
  - Tableau utilisateurs[] stocke les comptes en localStorage
  - connecter(email, mdp) : cherche l'utilisateur et crée la session
  - inscrire(nom, prenom, email, mdp) : ajoute un nouvel utilisateur
  - estConnecte() : vérifie si une session existe
  - deconnecter() : supprime la session et redirige
  - majMenu() : met à jour la navbar selon la connexion

panier.js :
  - getPanier() : récupère le panier depuis localStorage
  - ajouterAuPanier(id) : ajoute ou incrémente un produit
  - supprimerDuPanier(id) : retire un produit
  - changerQuantite(id, delta) : +1 ou -1 sur la quantité
  - getTotal() : calcule le total du panier
  - majCompteurPanier() : met à jour le badge dans le menu

Validation avec RegEx (connexion.html, inscription.html, commande.html) :
  - Email    : /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  - Mot de passe : /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/
  - Nom/Prénom : /^[A-Za-zÀ-ÿ\s'-]{2,50}$/
  - Téléphone : /^(05|06|07)[0-9]{8}$/

Filtrage des produits (produits.html) :
  - Filtrage par catégorie avec les boutons (côté client uniquement)
  - Recherche en temps réel par nom, description ou catégorie
  - Les deux filtres peuvent être combinés

NOMS DES MEMBRES DU GROUPE :
------------------------------
  - Nom Prénom 1
  - Nom Prénom 2
  - Nom Prénom 3

========================================
