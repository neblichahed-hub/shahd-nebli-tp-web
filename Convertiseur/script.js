function remplirUnites() {
    let cat = document.getElementById("categorie").value;
    let depart = document.getElementById("depart");
    let arrivee = document.getElementById("arrivee");

    depart.innerHTML = "";
    arrivee.innerHTML = ""; // apres changement d'unites , les champs se vident

    let unites = [];
    if (cat === "longueur") unites = ["m", "km", "cm", "mile"];
    else if (cat === "masse") unites = ["kg", "g", "tonne", "livre"];
    else if (cat === "temperature") unites = ["°C", "°F", "K"];

    for (let i = 0; i < unites.length; i++) {
        depart.appendChild(new Option(unites[i], unites[i]));
        arrivee.appendChild(new Option(unites[i], unites[i]));
    }

    arrivee.selectedIndex = unites.length > 1 ? 1 : 0;
    convertir();
}

function inverserUnites() {
    let depart = document.getElementById("depart");
    let arrivee = document.getElementById("arrivee");
    let temp = depart.value;
    depart.value = arrivee.value;
    arrivee.value = temp;
    convertir();
}

function convertir() {
    let cat = document.getElementById("categorie").value;
    let texte = document.getElementById("valeur").value.trim().replace(",", ".");
    let de = document.getElementById("depart").value;
    let vers = document.getElementById("arrivee").value;
    let resultat = document.getElementById("resultat");

    if (texte === "") {
        resultat.innerText = "Veuillez saisir une valeur.";
        resultat.className = "resultat erreur";
        return;
    }

    let nombre = Number(texte);
    if (isNaN(nombre) || !isFinite(nombre)) {
        resultat.innerText = "Valeur non numérique (ex. 12,5).";
        resultat.className = "resultat erreur";
        return;
    }

    let res = nombre;

    if (cat === "longueur") {
        let f = { m: 1, km: 1000, cm: 0.01, mile: 1609.344 };
        if (!(de in f) || !(vers in f)) {
            resultat.innerText = "Unité de longueur invalide.";
            resultat.className = "resultat erreur";
            return;
        }
        res = (nombre * f[de]) / f[vers];
    } else if (cat === "masse") {
        let f = { kg: 1, g: 0.001, tonne: 1000, livre: 0.45359237 };
        if (!(de in f) || !(vers in f)) {
            resultat.innerText = "Unité de masse invalide.";
            resultat.className = "resultat erreur";
            return;
        }
        res = (nombre * f[de]) / f[vers];
    } else if (cat === "temperature") {
        let c = nombre;
        if (de === "°F") c = (nombre - 32) * 5 / 9;
        else if (de === "K") c = nombre - 273.15;

        if (vers === "°C") res = c;
        else if (vers === "°F") res = c * 9 / 5 + 32;
        else if (vers === "K") res = c + 273.15;
        else {
            resultat.innerText = "Unité de température invalide.";
            resultat.className = "resultat erreur";
            return;
        }
    }

    let texteFormate = Number.isInteger(res)
        ? res.toLocaleString("fr-FR")
        : res.toLocaleString("fr-FR", { maximumSignificantDigits: 6 });

    resultat.innerText = texteFormate + " " + vers;
    resultat.className = "resultat";
}

document.addEventListener("DOMContentLoaded", remplirUnites); 