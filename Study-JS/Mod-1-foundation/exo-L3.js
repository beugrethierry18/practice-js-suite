const verifierPrix = (prix) => {
  if (prix > 100) {
    return `C'est cher !`;
  } else {
    return `C'est abordable !`;
  }
};

const test1 = verifierPrix(150);
const test2 = verifierPrix(45);

console.log(verifierPrix(test1));
console.log(verifierPrix(test2));
