let nomi: string[] = [];
let punteggi: number[] = [];

function Aggiungi(): void {
    let messaggio = document.getElementById("messaggio") as HTMLElement;
    messaggio.textContent = "";

    let nomeInput = document.getElementById("nome") as HTMLInputElement;
    let punteggioInput = document.getElementById("punteggio") as HTMLInputElement;

    let nome = nomeInput.value.trim();
    let punteggioTesto = punteggioInput.value.trim();

    if (nome === "" || punteggioTesto === "") {
        messaggio.textContent = "Mancano dati.";
        return;
    }

    let punteggio = Number(punteggioTesto);
    if (Number.isNaN(punteggio) || punteggio < 0 || punteggio > 100) {
        messaggio.textContent = "Inserisci il punteggio (0-100).";
        return;
    }

    nomi.push(nome);
    punteggi.push(punteggio);

    nomeInput.value = "";
    punteggioInput.value = "";

    aggiornaTutto();
}

function aggiornaTutto(): void {
    let corpoTabella = document.getElementById("tabella-body") as HTMLElement;
    let risultati = document.getElementById("risultati") as HTMLElement;
    
    corpoTabella.innerHTML = "";

    let somma = 0;
    let indiceMax = 0;
    let indiceMin = 0;

    for (let i = 0; i < nomi.length; i++) {
        let nomeCorrente = nomi[i];
        let punteggioCorrente = punteggi[i];

        if (nomeCorrente !== undefined && punteggioCorrente !== undefined) {
            let riga = document.createElement("tr");
            corpoTabella.appendChild(riga);

            let cellaN = document.createElement("td");
            cellaN.textContent = String(i + 1);
            riga.appendChild(cellaN);

            let cellaNome = document.createElement("td");
            cellaNome.textContent = nomeCorrente;
            riga.appendChild(cellaNome);

            let cellaPunteggio = document.createElement("td");
            cellaPunteggio.textContent = String(punteggioCorrente);
            riga.appendChild(cellaPunteggio);

            somma = somma + punteggioCorrente;

            let pMax = punteggi[indiceMax];
            let pMin = punteggi[indiceMin];
            
            if (pMax !== undefined && punteggioCorrente > pMax) {
                indiceMax = i;
            }
            if (pMin !== undefined && punteggioCorrente < pMin) {
                indiceMin = i;
            }
        }
    }

    let media = 0;
    if (punteggi.length > 0) {
        media = somma / punteggi.length;
    }

    let nomeMax = nomi[indiceMax];
    let nomeMin = nomi[indiceMin];
    let valMax = punteggi[indiceMax];
    let valMin = punteggi[indiceMin];

    let qualificati: string[] = [];
    for (let i = 0; i < punteggi.length; i++) {
        let p = punteggi[i];
        let n = nomi[i];
        if (p !== undefined && n !== undefined) {
            if (p >= 50) {
                qualificati.push(n);
            }
        }
    }

    let stringaQualificati = "";
    for (let i = 0; i < qualificati.length; i++) {
        stringaQualificati = stringaQualificati + qualificati[i] + " - ";
    }

    let contaCoppie = 0;
    let stringaCoppie = "";
    for (let i = 0; i < punteggi.length - 1; i++) {
        let p1 = punteggi[i];
        let p2 = punteggi[i + 1];
        if (p1 !== undefined && p2 !== undefined) {
            if (p1 === p2) {
                contaCoppie++;
                stringaCoppie = stringaCoppie + p1 + " - ";
            }
        }
    }

    if (nomi.length === 0) {
        risultati.innerHTML = "Nessun giocatore inserito.";
    } else {
       risultati.innerHTML = "Totale: " + somma + 
                      "<br>Media: " + media.toFixed(2) + 
                      "<br>Max: " + nomeMax + " (" + valMax + ")" + 
                      "<br>Min: " + nomeMin + " (" + valMin + ")" + 
                      "<br>Qualificati : " + qualificati.length + " (" + stringaQualificati + ")" + 
                      "<br>Coppie consecutive uguali: " + contaCoppie + " (" + stringaCoppie + ")";
    }
}

function cercaGiocatore(): void {
    let esito = document.getElementById("esitoRicerca") as HTMLElement;
    let nomeCercato = (document.getElementById("cerca") as HTMLInputElement).value.trim().toLowerCase();
    let trovato = false;

    if (nomeCercato === "") {
        esito.textContent = "Inserisci un nome da cercare.";
        return;
    }

    for (let i = 0; i < nomi.length; i++) {
        let nomeCorrente = nomi[i];
        if (nomeCorrente !== undefined) {
            if (nomeCorrente.toLowerCase() === nomeCercato) {
                let p = punteggi[i];
                if (p !== undefined) {
                    esito.textContent = "Il punteggio di " + nomeCorrente + " è: " + p;
                    trovato = true;
                }
            }
        }
    }

    if (trovato === false) {
        esito.textContent = "giocatore non trovato.";
    }
}

function applicaBonus(): void {
    for (let i = 0; i < punteggi.length; i++) {
        let p = punteggi[i];
        if (p !== undefined) {
            if (i % 2 === 0) { 
                punteggi[i] = p + (p * 0.10);
            }
        }
    }
    aggiornaTutto(); 
}