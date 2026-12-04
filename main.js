import { colis, ENTREPOT } from "./data/colis.js";
import { genererRapport } from "./src/rapport.js";
import { joursEnStock, trouverColis } from "./src/stock.js";
import { calculerPrix } from "./src/tarifs.js";

const AUJOURDHUI = "2026-12-04";

console.log(genererRapport(colis, AUJOURDHUI, ENTREPOT));

const recherche = trouverColis(colis, "CX-1003");
console.log("Recherche CX-1003 :", recherche);

console.log("Prix d'envoi :", recherche ? calculerPrix(recherche) : "colis introuvable");

/*const king = (poidsTotal(filtrerParStatut(colis, "retour")));
console.log(king);*/

console.log(joursEnStock(colisCible, aujourdHui));

// === Nouvelles fonctionnalités ===
// Partie 3 : chaque fonctionnalité affiche ici son résultat.
