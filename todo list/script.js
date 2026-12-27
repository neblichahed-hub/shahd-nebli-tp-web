var taches = JSON.parse(localStorage.getItem('taches')) || [];
var filtre = 'toutes';

function ajouter() {
  var champ = document.getElementById('champ');
  if (champ.value.trim() === '') {
    return;
  }
  taches.push({ texte: champ.value, faite: false });
  champ.value = '';
  afficher();
}

function cocher(i) {
  taches[i].faite = !taches[i].faite;
  afficher();
}

function supprimer(i) {
  taches.splice(i, 1);
  afficher();
}

function modifier(i) {
  var texte = prompt('Modifier la tâche :', taches[i].texte);
  if (texte && texte.trim() !== '') {
    taches[i].texte = texte;
    afficher();
  }
}

function filtrer(choix) {
  filtre = choix;
  afficher();
}

function afficher() {
  var html = '';
  var restantes = 0;

  for (var i = 0; i < taches.length; i++) {
    var faite = taches[i].faite;
    if (!faite) {
      restantes++;
    }
    if ((filtre === 'actives' && faite) || (filtre === 'terminees' && !faite)) {
      continue;
    }
    var texte = taches[i].texte.replace(/</g, '&lt;'); // le texte ne devient pas du HTML
    html += '<li class="' + (faite ? 'faite' : '') + '">'
      + '<input type="checkbox" onclick="cocher(' + i + ')" ' + (faite ? 'checked' : '') + '>'
      + '<span>' + texte + '</span>'
      + '<button onclick="modifier(' + i + ')">Modifier</button>'
      + '<button onclick="supprimer(' + i + ')">Supprimer</button>'
      + '</li>';
  }

  document.getElementById('liste').innerHTML = html;
  document.getElementById('compteur').innerHTML = 'Tâches restantes : ' + restantes;
  localStorage.setItem('taches', JSON.stringify(taches));
}

afficher();