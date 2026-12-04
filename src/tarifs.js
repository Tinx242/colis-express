/**
 * Calcule le prix d'envoi d'un colis.
 * Tarifs : moins de 2 kg : 4,90 € ; de 2 kg à moins de 10 kg : 8,90 € ;
 * 10 kg et plus : 14,90 €. Un colis express coûte 50 % de plus.
 * Le résultat est arrondi au centime.
 * @param {object} c un colis
 * @returns {number} le prix en centimes
 */
const POIDS_PETIT = 2;
const POIDS_MOYEN = 10;
const PRIX_PETIT = 4.9;
const PRIX_MOYEN = 8.9;
const PRIX_GRAND = 14.9;
const EXPRESS = 1.5;
const CENTIMES = 100;

export function calculerPrix(colis) {
  let prix;
  if (colis.poids < POIDS_PETIT) {
    prix = PRIX_PETIT;
  } else if (colis.poids < POIDS_MOYEN) {
    prix = PRIX_MOYEN;
  } else {
    prix = PRIX_GRAND;
  }
  if (colis.priorite === "express") {
    prix = prix * EXPRESS;
  }
  return Math.round(prix * CENTIMES) / CENTIMES;
}
