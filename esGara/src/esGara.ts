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
    let risultatoDiv = document.getElementById("risultati-gara") as HTMLElement;
    let somma = 0;

    for (let i = 0; i < saltiAtleti.length; i++) {
        somma = somma + (saltiAtleti[i] as number);
    }

    let media = somma / saltiAtleti.length;
    let html = "<h2>Risultati della gara</h2>";
    html = html + "<p><strong>Media:</strong> " + media.toFixed(2) + " m</p>";

    html = html + "<h3>Sopra la media:</h3><ul>";
    for (let i = 0; i < saltiAtleti.length; i++) {
        if ((saltiAtleti[i] as number) > media) {
            html = html + "<li>" + nomiAtleti[i] + " (" + (saltiAtleti[i] as number).toFixed(2) + ")</li>";
        }
    }
    html = html + "</ul>";

    for (let i = 0; i < saltiAtleti.length - 1; i++) {
        for (let j = 0; j < saltiAtleti.length - 1 - i; j++) {
            let salto1 = saltiAtleti[j] as number;
            let salto2 = saltiAtleti[j + 1] as number;

            if (salto1 < salto2) {
                let tempSalto = saltiAtleti[j] as number;
                saltiAtleti[j] = saltiAtleti[j + 1] as number;
                saltiAtleti[j + 1] = tempSalto;

                let tempNome = nomiAtleti[j] as string;
                nomiAtleti[j] = nomiAtleti[j + 1] as string;
                nomiAtleti[j + 1] = tempNome;
            }
        }
    }

    let vincitore = nomiAtleti[0];
    let saltoVincitore = saltiAtleti[0] as number;
    let secondoNome = nomiAtleti[1];
    let saltoSecondo = saltiAtleti[1] as number;
    let distaccoCm = (saltoVincitore - saltoSecondo) * 100;

    html = html + "<p><strong>Vincitore:</strong> " + vincitore + ", con " + distaccoCm.toFixed(0) + " cm di distacco su " + secondoNome + "</p>";

    html = html + "<h3>Classifica finale:</h3><ol>";
    for (let i = 0; i < nomiAtleti.length; i++) {
        html = html + "<li>" + nomiAtleti[i] + " " + (saltiAtleti[i] as number).toFixed(2) + " m</li>";
    }
    html = html + "</ol>";

    risultatoDiv.innerHTML = html;
}

function cercaAtleta(): void {
    let esito = document.getElementById("esitoRicerca") as HTMLElement;
    let nomeCercato = (document.getElementById("nomeCerca") as HTMLInputElement).value.trim().toLowerCase();
    let trovato = false;

    for (let i = 0; i < nomiAtleti.length; i++) {
        let nomeCorrente = nomiAtleti[i];
        if (nomeCorrente !== undefined) {
            if (nomeCorrente.toLowerCase() === nomeCercato) {
                esito.textContent = nomeCorrente + ": " + (i + 1) + "° posto, " + (saltiAtleti[i] as number).toFixed(2) + " m";
                trovato = true;
                break;
            }
        }
    }

    if (trovato === false) {
        esito.textContent = "Atleta non trovato.";
    }
}