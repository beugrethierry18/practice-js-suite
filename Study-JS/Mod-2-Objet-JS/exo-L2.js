const villes = ["Paris", "Lyon", "Marseille"];
const affichePremierVille = (listeDeVille) => {
  return `La premiere ville de la liste est ${listeDeVille[0]} et la liste contient ${listeDeVille.length} villes.`;
};

const message = affichePremierVille(villes);
console.log(message);
