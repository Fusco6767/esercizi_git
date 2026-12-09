"use strict";
let numeri = [];
let stringaOriginale = "";
for (let i = 0; i < 100; i++) {
    let numeroRandom = Math.floor(Math.random() * 100) + 1;
    numeri.push(numeroRandom);
    stringaOriginale = stringaOriginale + numeroRandom + " - ";
}
alert("Vettore originale:\n" + stringaOriginale);
let stringaCoppie = "";
let contaCoppie = 0;
for (let i = 0; i < numeri.length - 1; i++) {
    let numAttuale = numeri[i];
    let numSuccessivo = numeri[i + 1];
    if (numAttuale !== undefined && numSuccessivo !== undefined) {
        if (numAttuale === numSuccessivo) {
            stringaCoppie = stringaCoppie + numAttuale + " (posizione " + i + " e " + (i + 1) + ")\n";
            contaCoppie = contaCoppie + 1;
        }
    }
}
if (contaCoppie === 0) {
    alert("Non ci sono numeri uguali consecutivi.");
}
else {
    alert("Ci sono " + contaCoppie + " coppie di numeri uguali consecutivi:\n" + stringaCoppie);
}
for (let i = 0; i < numeri.length; i++) {
    if (i % 2 === 0) {
        let numCorrente = numeri[i];
        if (numCorrente !== undefined) {
            numeri[i] = numCorrente + (numCorrente * 0.10);
        }
    }
}
let stringaAggiornata = "";
for (let i = 0; i < numeri.length; i++) {
    let numCorrente = numeri[i];
    if (numCorrente !== undefined) {
        stringaAggiornata = stringaAggiornata + numCorrente.toFixed(2) + " - ";
    }
}
alert("Vettore aggiornato (indici pari aumentati del 10%):\n" + stringaAggiornata);
//# sourceMappingURL=es2.js.map