## C1. Responsabilités de `genererRapport`

La fonction fait trop de choses à la fois :
1. Elle écrit l'en-tête du rapport (entrepôt et date).
2. Elle filtre les colis en stock ( `getColisLivres`).
3. Elle compte les colis express.
4. Elle calcule le poids total des colis en stock.
5. Elle calcule la valeur d'expédition, en recopiant les tarifs de `calculerPrix`.
6. Elle trie les colis par poids et garde les 3 plus lourds, en modifiant le tableau reçu.

Découpage :
- `filtrerParStatut(liste, "en_stock")` : colis en stock
- `colisExpress(liste).length` : nombre de colis express
- `poidsTotal(liste)` : poids total arrondi au dixième
- `compterParStatut(liste)` : répartition par statut
- `valeurExpedition(liste)` : somme des `calculerPrix(c)` (`tarifs.js`)
- `colisLesPlusLourds(liste, n)` : trie une copie et renvoie les n premiers
- `formaterColisLourds(liste)` et `formaterRepartition(compte)` : mise en forme des lignes
- `genererRapport` appele les fonctions et assemble le texte.

