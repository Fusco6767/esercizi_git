"use strict";
let nomiAtleti = [];
let saltiAtleti = [];
let totaleAtletiDaInserire = 0;
function impostaGara() {
    let messaggio = document.getElementById("messaggio");
    let numAtletiInput = Number(document.getElementById("numAtleti").value);
    messaggio.textContent = "";
    if (Number.isNaN(numAtletiInput) || !Number.isInteger(numAtletiInput) || numAtletiInput < 3 || numAtletiInput > 15) {
        messaggio.textContent = "Inserisci un numero di atleti valido (da 3 a 15).";
        return;
    }
    totaleAtletiDaInserire = numAtletiInput;
    nomiAtleti = [];
    saltiAtleti = [];
    document.getElementById("sezione-impostazione").style.display = "none";
    document.getElementById("sezione-inserimento").style.display = "block";
    aggiornaContatore();
}
function aggiornaContatore() {
    let contatore = document.getElementById("contatore");
    contatore.textContent = "Inserisci atleta " + (nomiAtleti.length + 1) + " di " + totaleAtletiDaInserire;
}
function aggiungiAtleta() {
    let messaggio = document.getElementById("messaggio");
    messaggio.textContent = "";
    let nome = document.getElementById("nomeAtleta").value.trim();
    let saltoInput = Number(document.getElementById("saltoAtleta").value);
    if (nome === "") {
        messaggio.textContent = "Inserisci il nome dell'atleta.";
        return;
    }
    if (Number.isNaN(saltoInput) || saltoInput < 0 || saltoInput > 9) {
        messaggio.textContent = "La misura deve essere un numero compreso tra 0 e 9 metri.";
        return;
    }
    nomiAtleti.push(nome);
    saltiAtleti.push(saltoInput);
    document.getElementById("nomeAtleta").value = "";
    document.getElementById("saltoAtleta").value = "";
    if (nomiAtleti.length === totaleAtletiDaInserire) {
        document.getElementById("sezione-inserimento").style.display = "none";
        document.getElementById("sezione-risultati").style.display = "block";
        calcolaGara();
    }
    else {
        aggiornaContatore();
    }
}
function calcolaGara() {
    let somma = 0;
    for (let i = 0; i < saltiAtleti.length; i++) {
        let saltoCorrente = saltiAtleti[i];
        if (saltoCorrente !== undefined) {
            somma = somma + saltoCorrente;
        }
    }
    let media = somma / saltiAtleti.length;
    let testoMedia = document.getElementById("testo-media");
    testoMedia.textContent = media.toFixed(2) + " m";
    let listaSopraMedia = document.getElementById("lista-sopra-media");
    listaSopraMedia.innerHTML = "";
    for (let i = 0; i < saltiAtleti.length; i++) {
        let saltoCorrente = saltiAtleti[i];
        if (saltoCorrente !== undefined) {
            if (saltoCorrente > media) {
                let nuovaRiga = document.createElement("li");
                nuovaRiga.textContent = nomiAtleti[i] + " (" + saltoCorrente.toFixed(2) + ")";
                listaSopraMedia.appendChild(nuovaRiga);
            }
        }
    }
    for (let i = 0; i < saltiAtleti.length - 1; i++) {
        for (let j = 0; j < saltiAtleti.length - 1 - i; j++) {
            let salto1 = saltiAtleti[j];
            let salto2 = saltiAtleti[j + 1];
            if (salto1 !== undefined && salto2 !== undefined) {
                if (salto1 < salto2) {
                    let tempSalto = salto1;
                    saltiAtleti[j] = salto2;
                    saltiAtleti[j + 1] = tempSalto;
                    let tempNome = nomiAtleti[j];
                    let nomeSuccessivo = nomiAtleti[j + 1];
                    if (tempNome !== undefined && nomeSuccessivo !== undefined) {
                        nomiAtleti[j] = nomeSuccessivo;
                        nomiAtleti[j + 1] = tempNome;
                    }
                }
            }
        }
    }
    let vincitore = nomiAtleti[0];
    let saltoVincitore = saltiAtleti[0];
    let secondoNome = nomiAtleti[1];
    let saltoSecondo = saltiAtleti[1];
    let testoVincitore = document.getElementById("testo-vincitore");
    if (saltoVincitore !== undefined && saltoSecondo !== undefined) {
        let distaccoCm = (saltoVincitore - saltoSecondo) * 100;
        testoVincitore.textContent = "Vincitore: " + vincitore + ", con " + distaccoCm.toFixed(0) + " cm di distacco su " + secondoNome;
    }
    let listaClassifica = document.getElementById("lista-classifica");
    listaClassifica.innerHTML = "";
    for (let i = 0; i < nomiAtleti.length; i++) {
        let saltoCorrente = saltiAtleti[i];
        if (saltoCorrente !== undefined) {
            let riga = document.createElement("li");
            riga.textContent = nomiAtleti[i] + " " + saltoCorrente.toFixed(2) + " m";
            listaClassifica.appendChild(riga);
        }
    }
}
function cercaAtleta() {
    let esito = document.getElementById("esitoRicerca");
    let nomeCercato = document.getElementById("nomeCerca").value.trim().toLowerCase();
    let trovato = false;
    for (let i = 0; i < nomiAtleti.length; i++) {
        let nomeCorrente = nomiAtleti[i];
        if (nomeCorrente !== undefined) {
            if (nomeCorrente.toLowerCase() === nomeCercato) {
                let saltoCorrente = saltiAtleti[i];
                if (saltoCorrente !== undefined) {
                    esito.textContent = nomeCorrente + ": " + (i + 1) + "° posto, " + saltoCorrente.toFixed(2) + " m";
                    trovato = true;
                }
            }
        }
    }
    if (trovato === false) {
        esito.textContent = "Atleta non trovato.";
    }
}
//# sourceMappingURL=esGara.js.map