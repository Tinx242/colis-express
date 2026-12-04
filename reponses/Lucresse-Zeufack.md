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

## C2. `joursEnStock(trouverColis(colis, "CX-1010"), "2026-12-04")`

**Sans exécuter :** CX-1010 est arrivé le 2026-11-27. Du 27 novembre au 4 décembre,
il y a 7 jours, donc je m'attends a `7`.

**Après vérification :** j'avais faux :
`TypeError: Cannot read properties of undefined (reading 'dateArrivee')`.

**Pourquoi :** dans `trouverColis`, la fonction passée à `find` est
`(c) => { c.id === id; }`. Avec des accolades, il faut écrire `return`. Sans `return`,
elle renvoie toujours `undefined`, donc `find` ne trouve jamais le colis et renvoie
`undefined`. 

## C3. Commentaire faux et code mort

**Commentaires faux :**
- `src/rapport.js` : « trie les colis du plus récent au plus ancien », alors que
  le code trie par poids décroissant (`b.poids - a.poids`).

**Code mort :**
- `src/rapport.js` : `const debug = false;` est déclarée mais jamais utilisée.

**Pourquoi c'est gênant pour une équipe :** un collègue lit le commentaire
plutôt que le code, il se fait une fausse idée et introduit un bug.
Le code mort encombre la lecture, fait perdre du temps
