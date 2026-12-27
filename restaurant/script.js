function verifierNom() {
    let nom = document.getElementById("name").value;
    if (nom.length < 3 ) {
        alert("Veuillez saisir un nom valide ");
        return false;
    }
    return true;
}


function verifierEmail() {
    let email = document.getElementById("email").value;
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1 ) {
        alert("Adresse email invalide.");
        return false;
    }
    return true;
}

function verifierDateHeure() {
    let date = document.getElementById("date").value;
    let heure = document.getElementById("time").value;

    if (date == "") {
        alert("Veuillez choisir une date de réservation.");
        return false;
    }
    if (heure == "") {
        alert("Veuillez choisir une heure de réservation.");
        return false;
    }

    let heures = parseInt(heure.split(":")[0]);
    if (heures < 10 || heures > 23) {
        alert("Le restaurant est ouvert de 10h à 23h.");
        return false;
    }
    return true;
}


function verifierFormulaire() {

    if (!verifierNom()) return false;
    if (!verifierEmail()) return false;
    if (!verifierDateHeure()) return false;

    afficherRecu();


    return true;

}





