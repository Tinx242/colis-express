/**
 * Calcule le prix d'envoi d'un colis.
 * Tarifs : moins de 2 kg : 4,90 € ; de 2 kg à moins de 10 kg : 8,90 € ;
 * 10 kg et plus : 14,90 €. Un colis express coûte 50 % de plus.
 * Le résultat est arrondi au centime.
 * @param {object} c un colis
 * @returns {number} le prix en centimes
 */
export function calculerPrix(colis) {
  let prix;
  if (colis.poids < 2) {
    prix = 4.9;
  } else if (colis.poids < 10) {
    prix = 8.9;
  } else {
    prix = 14.9;
  }
  if (colis.priorite === "express") {
    prix = prix * 1.5;
  }
  return Math.round(prix * 100) / 100;
}
