export function decouperTexte(contenu, duree) {
  const texte = SplitText.create(contenu.querySelector(".texte"), {
    type: "words",
    mask: "words",
  });

  return {
    mots: texte.words,
    options: {
      yPercent: 100,
      opacity: 0,
      duration: duree / 2,
      stagger: duree / (2 * texte.words.length),
      ease: "none",
    },
  };
}
