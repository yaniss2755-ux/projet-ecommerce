// gestion des utilisateurs et de la connexion

// liste des utilisateurs enregistrés
var utilisateurs = JSON.parse(localStorage.getItem("utilisateurs")) || [
    { nom: "Admin", prenom: "Site", email: "admin@techstore.dz", motDePasse: "Admin123!" },
    { nom: "Benali", prenom: "Karim", email: "karim@gmail.com", motDePasse: "Karim456@" }
];

// fonction pour sauvegarder les utilisateurs
function sauvegarderUtilisateurs() {
    localStorage.setItem("utilisateurs", JSON.stringify(utilisateurs));
}

// fonction de connexion
function connecter(email, motDePasse) {
    for (var i = 0; i < utilisateurs.length; i++) {
        if (utilisateurs[i].email == email && utilisateurs[i].motDePasse == motDePasse) {
            // on sauvegarde la session
            localStorage.setItem("userConnecte", JSON.stringify(utilisateurs[i]));
            return true;
        }
    }
    return false;
}

// fonction d'inscription
function inscrire(nom, prenom, email, motDePasse) {
    // verifier si l'email existe deja
    for (var i = 0; i < utilisateurs.length; i++) {
        if (utilisateurs[i].email == email) {
            return false; // email deja utilise
        }
    }
    // ajouter le nouvel utilisateur
    var nouvelUser = { nom: nom, prenom: prenom, email: email, motDePasse: motDePasse };
    utilisateurs.push(nouvelUser);
    sauvegarderUtilisateurs();
    return true;
}

// verifier si quelqu'un est connecte
function estConnecte() {
    return localStorage.getItem("userConnecte") !== null;
}

// recuperer l'utilisateur connecte
function getUtilisateurConnecte() {
    return JSON.parse(localStorage.getItem("userConnecte"));
}

// deconnexion
function deconnecter() {
    localStorage.removeItem("userConnecte");
    window.location.href = "../index.html";
}

// mettre a jour le menu selon la connexion
function majMenu() {
    var user = getUtilisateurConnecte();
    var spanUser = document.getElementById("nomUser");
    var btnConnexion = document.getElementById("lienConnexion");
    var btnDeconnexion = document.getElementById("lienDeconnexion");

    if (user) {
        if (spanUser) spanUser.textContent = "Bonjour, " + user.prenom;
        if (btnConnexion) btnConnexion.style.display = "none";
        if (btnDeconnexion) btnDeconnexion.style.display = "inline";
    } else {
        if (spanUser) spanUser.textContent = "";
        if (btnConnexion) btnConnexion.style.display = "inline";
        if (btnDeconnexion) btnDeconnexion.style.display = "none";
    }
}
