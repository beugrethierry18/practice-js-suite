// Declaration:
const panierClient = {
  proprietaire: "Thierry",
  articles: ["Livre", "Stylo", "Cahier"],
  ouvert: true,
};

// Function
const analyserPanier = (client) => {
  client.articles.push("Gomme", "Crayon");
  let compter = 0;
  for (const article of client.articles) {
    compter = compter + 1;
  }
  return `le panier de ${client.proprietaire} contient ${compter} articles.`;
};

// Appel et affichage
const bilanFinal = analyserPanier(panierClient);
console.log(bilanFinal);
