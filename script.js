



// 1. Déclaration des données(Base de données locale) 
const etudiants = [
    { prenom: "Ami", nom: "Diop", session: "matin" },
    { prenom: "Abdou", nom: "Gueye", session: "apres-midi" },
    { prenom: "Fatima", nom: "Dia", session: "matin" },
    { prenom: "Babacar", nom: "Mbaye", session: "apres-midi" },
    { prenom: "Khadija", nom: "Ndiaye", session: "matin" }
];



// 2. Récupération des saisies 
let prenomSaisi = prompt("Entrez votre prénom :");
let nomSaisi = prompt("Entrez votre nom :");
let heureSaisie = prompt("Entrez l'heure de votre pointage  (format HH:MM) :");

if (heureSaisie.length !== 5 || heureSaisie[2] !== ":") {
    console.log("Erreur : format invalide. Entrez l'heure comme ceci → HH:MM (ex: 08:30)");
} else {

// 3. Recherche de l'étudiant dans le tableau 
// .find() cherche l'objet qui correspond au nom et prénom

let eleveTrouve = etudiants.find(e =>
    e.prenom.toLowerCase() ===
    prenomSaisi.toLowerCase() &&
    e.nom.toLowerCase() === nomSaisi.toLowerCase()
);

// 4. Vérification de la logique
if (eleveTrouve) {
    if (eleveTrouve.session === "matin") {
        // Condition pour le matin
        if (heureSaisie >= "08:30" && heureSaisie <= "12:30") {
            console.log("Bonjour, pointage matin validé.");
        } else {
            console.log("Erreur : Vous êtes inscrit le matin. Pointez entre 08:30 et 12:30.");
        }
    } else if (eleveTrouve.session === "apres-midi") {
        // Condition pour l'après-midi
        if (heureSaisie >= "13:00" && heureSaisie <= "17:00") {
            console.log("Bonsoir, pointage apres-midi validé.");
        } else {
            console.log("Erreur : Vous êtes inscrit l'après-midi. Pointez entre 13:00 et 17:00.");
        }
    }
} else {
    console.log("Étudiant non trouvé !");
}

}