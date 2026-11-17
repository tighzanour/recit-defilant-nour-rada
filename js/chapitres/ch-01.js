export function createMedia() {
  return "";
}

export function animate(section) {
  const titreElement = section.querySelector(".titre");
  const texteElement = section.querySelector(".texte");
  const villageElement = section.querySelector(".village-parallaxe");
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // zoom out (normalement zoom in mais out rend mieux)
    gsap.fromTo(
      villageElement,
      {
        scale: 1.5,
      },
      {
        scale: 1,
        ease: "none",

        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          markers: true,
        },
      },
    );

    // splitext
    const titre = SplitText.create(titreElement, {
      type: "words, chars",
    });

    const texte = SplitText.create(texteElement, {
      type: "lines",
      mask: "lines",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        toggleActions: "play none none reverse",
        markers: true,
      },
    });

    tl.from(titre.chars, {
      y: 40,
      opacity: 0,
      stagger: 0.04,
      duration: 0.5,
    }).from(texte.lines, {
      yPercent: 100,
      stagger: 0.2,
      duration: 0.6,
    });
  });
}
