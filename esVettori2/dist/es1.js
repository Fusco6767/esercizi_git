"use strict";
let titoli = ["Il nome della rosa", "1984", "Il Signore degli Anelli", "Harry Potter", "Pinocchio"];
let copie = [3, 5, 2, 8, 1];
let titoloCercato = prompt("Inserisci il titolo del libro da cercare:");
let trovato = false;
if (titoloCercato !== null) {
    let titoloPulito = titoloCercato.trim().toLowerCase();
    for (let i = 0; i < titoli.length; i++) {
        let titoloCorrente = titoli[i];
        if (titoloCorrente !== undefined) {
            if (titoloCorrente.toLowerCase() === titoloPulito) {
                let copieDisponibili = copie[i];
                if (copieDisponibili !== undefined) {
                    alert("Il libro '" + titoli[i] + "' ha " + copieDisponibili + " copie disponibili.");
                    trovato = true;
                }
            }
        }
    }
    if (trovato === false) {
        alert("Errore: il libro non è presente in biblioteca.");
    }
    let indiceMax = 0;
    let indiceMin = 0;
    for (let i = 1; i < copie.length; i++) {
        let copieCorrenti = copie[i];
        let copieMax = copie[indiceMax];
        let copieMin = copie[indiceMin];
        if (copieCorrenti !== undefined && copieMax !== undefined && copieMin !== undefined) {
            if (copieCorrenti > copieMax) {
                indiceMax = i;
            }
            if (copieCorrenti < copieMin) {
                indiceMin = i;
            }
        }
    }
    let titoloMax = titoli[indiceMax];
    let titoloMin = titoli[indiceMin];
    let numMax = copie[indiceMax];
    let numMin = copie[indiceMin];
    if (titoloMax !== undefined && titoloMin !== undefined && numMax !== undefined && numMin !== undefined) {
        alert("Libro con più copie: " + titoloMax + " (" + numMax + " copie)\n" +
            "Libro con meno copie: " + titoloMin + " (" + numMin + " copie)");
    }
}
//# sourceMappingURL=es1.js.map