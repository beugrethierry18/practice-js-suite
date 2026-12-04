// Declaration:
const panierClient = {
  proprietaire: "Thierry",
  articles: ["Livre", "Stylo", "Cahier"],
  ouvert: true,
};

// Function
const analyserPanier = (client) => {
  client.articles.push("Gomme", "Crayon");
  const nombreArticles = client.articles.length;

  {
    return `le panier de ${client.proprietaire} contient ${nombreArticles} articles.`;
  }
};

// Appel et affichage
const bilanFinal = analyserPanier(panierClient);
console.log(bilanFinal);
