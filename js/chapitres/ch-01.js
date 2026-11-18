export function createMedia() {
  return "";
}

export function animate(section) {
  const sceneA = section.querySelector("#ch01-scene-a");
  const etapeA1 = sceneA.querySelector("#ch01-scene-a1");
  const etapeA2 = sceneA.querySelector("#ch01-scene-a2");
  const fondA1 = etapeA1.querySelector(".scene-fond");
  const contenuA1 = etapeA1.querySelector(".scene__contenu");
  const neigeA2 = etapeA2.querySelector(".neige-transition");

  const sceneB = section.querySelector("#ch01-scene-b");
  const neigeB = sceneB.querySelector(".neige-transition");
  const contenuB1 = sceneB.querySelector(".scene-b1__contenu");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set(etapeA2, {
      position: "absolute",
      top: 0,
      left: 0,
      autoAlpha: 0,
    });

    const titreA1 = SplitText.create(contenuA1.querySelector(".titre"), {
      type: "words, chars",
    });

    const texteA1 = SplitText.create(contenuA1.querySelector(".texte"), {
      type: "lines",
      mask: "lines",
    });

    const timelineA = gsap.timeline({
      scrollTrigger: {
        trigger: sceneA,
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: true,
      },
    });

    timelineA
      .from(fondA1, { scale: 1.12, duration: 0.55, ease: "none" }, 0)
      .from(titreA1.chars, {
        y: 40,
        opacity: 0,
        stagger: 0.01,
        duration: 0.15,
        ease: "none",
      }, 0)
      .from(texteA1.lines, { yPercent: 100, duration: 0.18, ease: "none" }, 0.25)
      .to(contenuA1, { autoAlpha: 0, duration: 0.15, ease: "none" }, 0.45)
      .to(etapeA2, { autoAlpha: 1, duration: 0.4, ease: "none" }, 0.55)
      .fromTo(neigeA2,
        { opacity: 0, yPercent: -10 },
        { opacity: 1, yPercent: 0, duration: 0.35, ease: "none" },
        0.65,
      );

    const timelineB = gsap.timeline({
      scrollTrigger: {
        trigger: sceneB,
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: true,
      },
    });

    timelineB
      .to(neigeB, { yPercent: 10, duration: 1, ease: "none" }, 0)
      .from(contenuB1, { autoAlpha: 0, y: 40, duration: 0.35, ease: "none" }, 0.2)
      .to(neigeB, { autoAlpha: 0, duration: 0.5, ease: "none" }, 0.5);
  });
}
