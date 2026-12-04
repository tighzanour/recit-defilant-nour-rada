
export function animate(section) {

  // Sélectionner les éléments dans le chapitre 4
  const q = gsap.utils.selector(section);

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // Apparition progressive de la scène A1
    gsap.from(q(".scene--village-rouge"), {
      opacity: 0,
      duration: 1,

      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        toggleActions: "play none none reverse",
        markers: true,
      },
    });

  });
}

export function animerTexte(section) {
  if (!section) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    section.querySelectorAll(".scene").forEach((scene) => {
      const paragraphe = scene.querySelector(".scene__contenu .texte");

      if (!paragraphe) return;

      const texte = SplitText.create(paragraphe, {
        type: "words",
        mask: "words",
      });

      gsap.from(texte.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.125,
        stagger: 0.125 / texte.words.length,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top 45%",
          end: "top top",
          scrub: true,
        },
      });
    });
  });
}
