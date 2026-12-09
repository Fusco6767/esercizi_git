let voti: number[] = [];

function aggiungiVoto(): void {
    let inputVoto = document.getElementById("voto") as HTMLInputElement;
    let testoVoto = inputVoto.value.trim();
    let messaggio = document.getElementById("riepilogo") as HTMLElement;

    if (testoVoto === "") {
        return;
    }

    let voto = Number(testoVoto);
    if (Number.isNaN(voto) || voto < 1 || voto > 10) {
        return;
    }

    voti.push(voto);
    inputVoto.value = "";

    let corpoTabella = document.getElementById("corpoTabella") as HTMLElement;
    corpoTabella.innerHTML = "";

    for (let i = 0; i < voti.length; i++) {
        let votoCorrente = voti[i];
        if (votoCorrente !== undefined) {
            let riga = document.createElement("tr");
            let cellaVoto = document.createElement("td");
            let cellaStato = document.createElement("td");
            
            cellaVoto.textContent = String(votoCorrente);
            if (votoCorrente >= 6) {
                cellaStato.textContent = "Sufficiente";
            } else {
                cellaStato.textContent = "Insufficiente";
            }

            riga.appendChild(cellaVoto);
            riga.appendChild(cellaStato);
            corpoTabella.appendChild(riga);
        }
    }

    let votiSufficienti: number[] = [];
    let sommaSufficienti = 0;

    for (let i = 0; i < voti.length; i++) {
        let v = voti[i];
        if (v !== undefined) {
            if (v >= 6) {
                votiSufficienti.push(v);
                sommaSufficienti = sommaSufficienti + v;
            }
        }
    }

    let media = 0;
    if (votiSufficienti.length > 0) {
        media = sommaSufficienti / votiSufficienti.length;
    }

    messaggio.textContent = "Voti sufficienti: " + votiSufficienti.length + " | Media: " + media.toFixed(2);
}