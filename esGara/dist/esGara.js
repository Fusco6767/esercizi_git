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
    let risultatoDiv = document.getElementById("risultati-gara");
    let somma = 0;
    for (let i = 0; i < saltiAtleti.length; i++) {
        somma = somma + saltiAtleti[i];
    }
    let media = somma / saltiAtleti.length;
    let html = "<h2>Risultati della gara</h2>";
    html = html + "<p><strong>Media:</strong> " + media.toFixed(2) + " m</p>";
    html = html + "<h3>Sopra la media:</h3><ul>";
    for (let i = 0; i < saltiAtleti.length; i++) {
        if (saltiAtleti[i] > media) {
            html = html + "<li>" + nomiAtleti[i] + " (" + saltiAtleti[i].toFixed(2) + ")</li>";
        }
    }
    html = html + "</ul>";
    for (let i = 0; i < saltiAtleti.length - 1; i++) {
        for (let j = 0; j < saltiAtleti.length - 1 - i; j++) {
            let salto1 = saltiAtleti[j];
            let salto2 = saltiAtleti[j + 1];
            if (salto1 < salto2) {
                let tempSalto = saltiAtleti[j];
                saltiAtleti[j] = saltiAtleti[j + 1];
                saltiAtleti[j + 1] = tempSalto;
                let tempNome = nomiAtleti[j];
                nomiAtleti[j] = nomiAtleti[j + 1];
                nomiAtleti[j + 1] = tempNome;
            }
        }
    }
    let vincitore = nomiAtleti[0];
    let saltoVincitore = saltiAtleti[0];
    let secondoNome = nomiAtleti[1];
    let saltoSecondo = saltiAtleti[1];
    let distaccoCm = (saltoVincitore - saltoSecondo) * 100;
    html = html + "<p><strong>Vincitore:</strong> " + vincitore + ", con " + distaccoCm.toFixed(0) + " cm di distacco su " + secondoNome + "</p>";
    html = html + "<h3>Classifica finale:</h3><ol>";
    for (let i = 0; i < nomiAtleti.length; i++) {
        html = html + "<li>" + nomiAtleti[i] + " " + saltiAtleti[i].toFixed(2) + " m</li>";
    }
    html = html + "</ol>";
    risultatoDiv.innerHTML = html;
}
function cercaAtleta() {
    let esito = document.getElementById("esitoRicerca");
    let nomeCercato = document.getElementById("nomeCerca").value.trim().toLowerCase();
    let trovato = false;
    for (let i = 0; i < nomiAtleti.length; i++) {
        let nomeCorrente = nomiAtleti[i];
        if (nomeCorrente !== undefined) {
            if (nomeCorrente.toLowerCase() === nomeCercato) {
                esito.textContent = nomeCorrente + ": " + (i + 1) + "° posto, " + saltiAtleti[i].toFixed(2) + " m";
                trovato = true;
                break;
            }
        }
    }
    if (trovato === false) {
        esito.textContent = "Atleta non trovato.";
    }
}
//# sourceMappingURL=esGara.js.map