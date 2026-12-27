var options = ['pierre', 'feuille', 'ciseaux'];
// Chaque clé bat la valeur associée
var bat = { pierre: 'ciseaux', feuille: 'pierre', ciseaux: 'feuille' };
var scoreJoueur = 0;
var scoreOrdi = 0;

function jouer(joueur) {
  var ordi = options[Math.floor(Math.random() * 3)];
  var message;

  if (joueur === ordi) {
    message = 'Égalité';
  } else if (bat[joueur] === ordi) {
    message = 'Gagné';
    scoreJoueur++;
  } else {
    message = 'Perdu';
    scoreOrdi++;
  }

  var manche = joueur + ' contre ' + ordi + ' : ' + message;
  var li = document.createElement('li');
  li.textContent = manche;
  document.getElementById('historique').prepend(li);

  if (scoreJoueur === 5 || scoreOrdi === 5) {
    manche = scoreJoueur === 5 ? 'Vous remportez la partie !' : 'L\'ordinateur remporte la partie !';
    activer(false);
  }
  afficher(manche);
}

function afficher(texte) {
  var resultat = document.getElementById('resultat');
  resultat.textContent = texte;
  resultat.classList.remove('anime');
  void resultat.offsetWidth; // relance l'animation CSS
  resultat.classList.add('anime');
  document.getElementById('scoreJoueur').textContent = scoreJoueur;
  document.getElementById('scoreOrdi').textContent = scoreOrdi;
}

function activer(oui) {
  document.querySelectorAll('.choix').forEach(function (b) { b.disabled = !oui; });
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  document.getElementById('historique').innerHTML = '';
  activer(true);
  afficher('À vous de jouer !');
}
