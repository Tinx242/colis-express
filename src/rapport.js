import { getColisLivres } from "./stock.js";

// Génère le rapport de stock
export function genererRapport(d, j, entrepot) {
  let tmp = "";
  const debug = false;
  tmp += `=== Rapport de stock · Entrepôt ${entrepot} · ${j} ===\n`;
  const colisEnStock = getColisLivres(d);
  tmp += `Colis en stock : ${colisEnStock.length}\n`;
  let n = 0;
  for (let i = 0; i < colisEnStock.length; i++) {
    if (colisEnStock[i].priorite === "express") n++;
  }
  tmp += `  dont express : ${n}\n`;
  let poidsTotal = 0;
  for (let i = 0; i < colisEnStock.length; i++) {
    poidsTotal = poidsTotal + colisEnStock[i].poids;
  }
  tmp += `Poids total en stock : ${Math.round(poidsTotal * 10) / 10} kg\n`;
  let valeur = 0;
  for (let i = 0; i < colisEnStock.length; i++) {
    let prix;
    if (colisEnStock[i].poids < 2) prix = 4.9;
    else if (colisEnStock[i].poids < 10) prix = 8.9;
    else prix = 14.9;
    if (colisEnStock[i].priorite === "express") prix = prix * 1.5;
    valeur = valeur + prix;
  }
  tmp += `Valeur d'expédition estimée : ${valeur.toFixed(2)} €\n`;
  // trie les colis du plus récent au plus ancien
  const colisTrie = [...listeColis].sort((a, b) => b.poids - a.poids);
  const colisLourd = colisTrie.filter((colis) => colis.statut === "en_stock").slice(0, 3);
  tmp += "Colis les plus lourds :\n";
  colisLourd.forEach((colis, index) => {
    tmp += `  ${index + 1}. ${colis.id} · ${colis.poids} kg · ${colis.destinataire.nom} (${colis.destinataire.ville})\n`;
  });
  // const anciens = d.filter((c) => c.statut === "livre");
  // tmp += "Livrés : " + anciens.length + "\n";
  tmp += "Répartition par statut :\n";
  const compteParStatut = {};
  for (let k = 0; k < listeColis.length; k++) {
    if (compteParStatut[listeColis[k].statut] === undefined) compteParStatut[listeColis[k].statut] = 0;
    compteParStatut[listeColis[k].statut]++;
  }
  for (const st of ["en_stock", "en_livraison", "livre", "retour"]) {
    tmp += `  ${st} : ${compteParStatut[st] || 0}\n`;
  }
  return tmp;
}
