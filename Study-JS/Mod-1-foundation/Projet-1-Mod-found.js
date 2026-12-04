//Projet de fin du module 1: fondation

// 1. Declaration of tarif const
const prixEnfant = "5€";
const prixEtudiant = "8€";
const tarifPlein = "12€";

// 2. Declaration of function
const calculerPrixBillet = (age, estEtudiant) => {
  if (age < 12) {
    return `Prix est de : ${prixEnfant}`;
  } else if (estEtudiant === true) {
    return `Prix est de : ${prixEtudiant}`;
  } else {
    return `Prix est de : ${tarifPlein}`;
  }
};
// 3. Appel de la fonction
const enfantNotEtudiant = calculerPrixBillet(9, false);
const adultEtudiant = calculerPrixBillet(24, true);
const adultNotEtudiant = calculerPrixBillet(30, false);

// 4. Tests representatifs avec 2 argeuments (age, estEtudiant)
console.log(enfantNotEtudiant);
console.log(adultEtudiant);
console.log(adultNotEtudiant);
