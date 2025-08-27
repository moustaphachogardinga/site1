// Changement de couleur au clic sur le bouton "Découvrir"
document.getElementById("discover-btn").addEventListener("click", function () {
  this.style.backgroundColor = "#228b22";
  alert("Merci de votre intérêt ! Découvrez nos services ci-dessous.");
});

// Fonction pour afficher un détail au clic sur une carte
function showDetails(service) {
  const messages = {
    nettoyage: "Nettoyage avec produits 100% naturels.",
    jardinage: "Entretien de jardins sans pesticides.",
    recyclage: "Collecte et tri sélectif optimisé."
  };
  alert(`Service sélectionné : ${messages[service]}`);
}

// Animation au survol des cartes (optionnel)
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.borderColor = '#2e8b57';
  });
  card.addEventListener('mouseout', () => {
    card.style.borderColor = 'transparent';
  });
});