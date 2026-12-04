## Personne A

**A1.** Il devrait coûter 22,35 € (14,90 € × 1,5). Le code renvoie réellement 13.35,
car `c.poids <= 10` applique le tarif de 8,90 € à un colis de 10 kg, puis le supplément express.

**A2.** a fonction GetColis.livre retourne en réalité la liste des livres actuellement en stock, il faudrait le renommer getColisEnStock et se trouve dans stock.js et rapport.js

**A3.** Non. genererRapport trie le tableau original par poids décroissant avec sort(), qui le modifie en place. Le premier colis devient CX-1003 (24,4 kg) ; avant, c’était CX-1001.En React, muter ainsi un tableau d’état ou une prop peut empêcher la détection du changement et provoquer des affichages ou comportements inattendus.