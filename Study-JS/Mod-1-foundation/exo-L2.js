// pratique Lecon 2

const calculerPrixTotal = (prixunitaire, quantite) => {
  const prixTotal = prixunitaire * quantite;
  {
    return `le montant total est de ${prixTotal}€`;
  }
};

const facture = calculerPrixTotal(10, 3);
console.log(facture);
