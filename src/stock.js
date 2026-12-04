/**
 * Renvoie le colis qui porte cet identifiant, ou undefined s'il n'existe pas.
 */

//Correction  de la methode "trouver colis" en ajoutant un return apres les alcollades
export function trouverColis(liste, id) {
  return liste.find((c) => { return c.id === id; });
}



/**
 * Renvoie les colis qui ont le statut demandé.
 */
export const filtrerParStatut = (liste, statut) => liste.filter((c) => c.statut === statut);

//Changement du nom de la methode getColisLivres en listeColisEnStock.
export function listeColisEnStock(liste) {
  return liste.filter((c) => c.statut === "en_stock");
}

/**
 * Renvoie uniquement les colis express.
 */
export const colisExpress = (liste) => liste.filter((c) => c.priorite === "express");

/**
 * Renvoie le poids total d'une liste de colis, en kg, arrondi au dixième.
 */
export function poidsTotal(liste) {
  const total = liste.reduce((somme, c) => somme + c.poids, 0);
  return Math.round(total * 10) / 10;
}

/**
 * Renvoie le nombre de jours entiers passés depuis l'arrivée du colis.
 * aujourdHui est une date au format "AAAA-MM-JJ".
 */

//changement des noms de variables : c->colisCible, ms->nbreJours.
export function joursEnStock(colisCible, aujourdHui) {
  const nbreJours = new Date(aujourdHui) - new Date(colisCible.dateArrivee);
  return Math.floor(nbreJours / (1000 * 60 * 60 * 24));
}

/**
 * Compte les colis par statut. Exemple : { en_stock: 3, livre: 1 }
 */
export function compterParStatut(liste) {
  const compterParStatut = {};

  for(const colis of liste){
    const statut = colis.statut;

    if(compterParStatut[statut] === undefined){
      compterParStatut[statut] = 0;
    }

    compterParStatut[statut]++;
  }

  return compterParStatut[statut]++;

}

 /*export function compterParStatut(liste) {
  const compterParStatut = {};
 
 for (var i = 0; i < liste.length; i++) {
    if (res[liste[i].statut] == undefined) {
      res[liste[i].statut] = 0;
    }
    res[liste[i].statut] = res[liste[i].statut] + 1;
  }
  return res;
}*/



//Reecriture propre de la fonction compterParStatut
export function compterParStatut(liste) {
  const resultat = {};

  liste.forEach((colis) => {
    if (resultat[colis.statut] === undefined) {
      resultat[colis.statut] = 0;
    }

    resultat[colis.statut]++;
  });

  return resultat;
}