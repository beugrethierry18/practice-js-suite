const produitEnStock = {
  nom: "Smartphone",
  prix: 500,
  enStock: true,
};

const produitEpuise = {
  nom: "Console PS5",
  prix: 450,
  enStock: false,
};

const verifierProduit = (article) => {
  if (article.enStock === true) {
    return `Le produit ${article.nom} coute ${article.prix}€`;
  } else {
    return `Le produit ${article.nom} est indisponible.`;
  }
};

console.log(verifierProduit(produitEnStock));
console.log(verifierProduit(produitEpuise));

// Autre exercice
const voiture = {
  marque: "Tesla",
  vitesse: 120,
  estElectrique: true,
};

const inspecterVoiture = (vehicule) => {
  if (vehicule.estElectrique === true) {
    return `La ${vehicule.marque} roule a ${vehicule.vitesse} km/h (electrique)`;
  } else {
    return `La ${vehicule.marque} roule a ${vehicule.vitesse} km/h (Thermique)`;
  }
};

const inspection = inspecterVoiture(voiture);

console.log(voiture);
