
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

