let nomiAtleti: string[] = [];
let saltiAtleti: number[] = [];
let totaleAtletiDaInserire: number = 0;

function impostaGara(): void {
    let messaggio = document.getElementById("messaggio") as HTMLElement;
    let numAtletiInput = Number((document.getElementById("numAtleti") as HTMLInputElement).value);
    messaggio.textContent = "";

    if (Number.isNaN(numAtletiInput) || !Number.isInteger(numAtletiInput) || numAtletiInput < 3 || numAtletiInput > 15) {
        messaggio.textContent = "Inserisci un numero di atleti valido (da 3 a 15).";
        return;
    }

    totaleAtletiDaInserire = numAtletiInput;
    nomiAtleti = [];
    saltiAtleti = [];

    (document.getElementById("sezione-impostazione") as HTMLElement).style.display = "none";
    (document.getElementById("sezione-inserimento") as HTMLElement).style.display = "block";
    
    aggiornaContatore();
}

function aggiornaContatore(): void {
    let contatore = document.getElementById("contatore") as HTMLElement;
    contatore.textContent = "Inserisci atleta " + (nomiAtleti.length + 1) + " di " + totaleAtletiDaInserire;
}

function aggiungiAtleta(): void {
    let messaggio = document.getElementById("messaggio") as HTMLElement;
    messaggio.textContent = "";

    let nome = (document.getElementById("nomeAtleta") as HTMLInputElement).value.trim();
    let saltoInput = Number((document.getElementById("saltoAtleta") as HTMLInputElement).value);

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

    (document.getElementById("nomeAtleta") as HTMLInputElement).value = "";
    (document.getElementById("saltoAtleta") as HTMLInputElement).value = "";

    if (nomiAtleti.length === totaleAtletiDaInserire) {
        (document.getElementById("sezione-inserimento") as HTMLElement).style.display = "none";
        (document.getElementById("sezione-risultati") as HTMLElement).style.display = "block";
        calcolaGara();
    } else {
        aggiornaContatore();
    }
}

function calcolaGara(): void {
    let somma = 0;

    for (let i = 0; i < saltiAtleti.length; i++) {
        let saltoCorrente = saltiAtleti[i];
        if (saltoCorrente !== undefined) {
            somma = somma + saltoCorrente;
        }
    }

    let media = somma / saltiAtleti.length;
    let testoMedia = document.getElementById("testo-media") as HTMLElement;
    testoMedia.textContent = media.toFixed(2) + " m";

    let listaSopraMedia = document.getElementById("lista-sopra-media") as HTMLElement;
    listaSopraMedia.innerHTML = "";

    for (let i = 0; i < saltiAtleti.length; i++) {
        let saltoCorrente = saltiAtleti[i];
        let nomeCorrente = nomiAtleti[i];
        if (saltoCorrente !== undefined && nomeCorrente !== undefined) {
            if (saltoCorrente > media) {
                let nuovaRiga = document.createElement("li");
                nuovaRiga.textContent = nomeCorrente + " (" + saltoCorrente.toFixed(2) + ")";
                listaSopraMedia.appendChild(nuovaRiga);
            }
        }
    }

    for (let i = 0; i < saltiAtleti.length - 1; i++) {
        for (let j = i + 1; j < saltiAtleti.length; j++) {
            let saltoAttuale = saltiAtleti[i];
            let saltoConfronto = saltiAtleti[j];

            if (saltoAttuale !== undefined && saltoConfronto !== undefined) {
                if (saltoAttuale < saltoConfronto) {
                    let tempSalto = saltoAttuale;
                    saltiAtleti[i] = saltoConfronto;
                    saltiAtleti[j] = tempSalto;

                    let tempNome = nomiAtleti[i];
                    let nomeConfronto = nomiAtleti[j];
                    if (tempNome !== undefined && nomeConfronto !== undefined) {
                        nomiAtleti[i] = nomeConfronto;
                        nomiAtleti[j] = tempNome;
                    }
                }
            }
        }
    }

    let vincitore = nomiAtleti[0];
    let saltoVincitore = saltiAtleti[0];
    let secondoNome = nomiAtleti[1];
    let saltoSecondo = saltiAtleti[1];
    let testoVincitore = document.getElementById("testo-vincitore") as HTMLElement;

    if (vincitore !== undefined && saltoVincitore !== undefined && secondoNome !== undefined && saltoSecondo !== undefined) {
        let distaccoCm = (saltoVincitore - saltoSecondo) * 100;
        testoVincitore.textContent = "Vincitore: " + vincitore + ", con " + distaccoCm.toFixed(0) + " cm di distacco su " + secondoNome;
    }

    let listaClassifica = document.getElementById("lista-classifica") as HTMLElement;
    listaClassifica.innerHTML = "";

    for (let i = 0; i < nomiAtleti.length; i++) {
        let saltoCorrente = saltiAtleti[i];
        let nomeCorrente = nomiAtleti[i];
        if (saltoCorrente !== undefined && nomeCorrente !== undefined) {
            let riga = document.createElement("li");
            riga.textContent = nomeCorrente + " " + saltoCorrente.toFixed(2) + " m";
            listaClassifica.appendChild(riga);
        }
    }
}

function cercaAtleta(): void {
    let esito = document.getElementById("esitoRicerca") as HTMLElement;
    let nomeCercato = (document.getElementById("nomeCerca") as HTMLInputElement).value.trim().toLowerCase();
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