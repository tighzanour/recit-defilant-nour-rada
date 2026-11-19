// chapitre 1
export function createMedia() {
  return "";
}

export function animate(section) {
  // ch-01, scene A
  const sceneA = section.querySelector("#ch01-scene-a");
  const etapeA1 = sceneA.querySelector("#ch01-scene-a1");
  const etapeA2 = sceneA.querySelector("#ch01-scene-a2");
  const fondA1 = etapeA1.querySelector(".scene-fond");
  const contenuA1 = etapeA1.querySelector(".scene__contenu");
  const neigeA2 = etapeA2.querySelector(".scene__neige");
  const contenuA2 = etapeA2.querySelector(".scene__contenu");

  // ch-01, scene B
  const sceneB = section.querySelector("#ch01-scene-b");
  const etapeB1 = sceneB.querySelector("#ch01-scene-b1");
  const etapeB2 = sceneB.querySelector("#ch01-scene-b2");
  const fondB1 = etapeB1.querySelector(".scene-b1__fond");
  const familleB1 = etapeB1.querySelector(".scene-b1__famille");
  const coeurB2 = etapeB2.querySelector(".scene-b2__coeur");
  const sourireB2 = etapeB2.querySelector(".scene-b2__sourire");
  const salutB2 = etapeB2.querySelector(".scene-b2__salut");
  const contenuB2 = etapeB2.querySelector(".scene__contenu");

  // ch-01, scene C
  const sceneC = section.querySelector("#ch01-scene-c");
  const etapeC1 = sceneC.querySelector("#ch01-scene-c1");
  const etapeC2 = sceneC.querySelector("#ch01-scene-c2");
  const repasC2 = etapeC2.querySelector(".scene-c2__repas");
  const contenuC2 = etapeC2.querySelector(".scene__contenu");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set([etapeA2, etapeB2, etapeC2], {
      position: "absolute",
      top: 0,
      left: 0,
      autoAlpha: 0,
    });

    gsap.set(salutB2, { autoAlpha: 0 });

    // ch-01, scene A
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
      .to(fondA1, { scale: 1.12, duration: 0.55, ease: "none" }, 0)
      .from(titreA1.chars, {
        y: 40,
        opacity: 0,
        stagger: 0.01,
        duration: 0.15,
        ease: "none",
      }, 0)
      .from(texteA1.lines, { yPercent: 100, duration: 0.18, ease: "none" }, 0.25)
      .to(contenuA1, { autoAlpha: 0, duration: 0.15, ease: "none" }, 0.45)
      .to(etapeA2, { autoAlpha: 1, duration: 0.27, ease: "none" }, 0.55)
      .from(neigeA2, { opacity: 0, duration: 0.25, ease: "none" }, 0.66)
      .from(contenuA2, { autoAlpha: 0, duration: 0.18, ease: "none" }, 0.84);

    // ch-01, scene B
    const timelineB = gsap.timeline({
      scrollTrigger: {
        trigger: sceneB,
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: true,
      },
    });

    timelineB
      .from(fondB1, { autoAlpha: 0, duration: 0.3, ease: "none" }, 0)
      .from(familleB1, { autoAlpha: 0, y: 16, duration: 0.3 }, 0.35)
      .to(etapeB2, { autoAlpha: 1, duration: 0.35, ease: "none" }, 0.95)
      .from(coeurB2, { autoAlpha: 0, y: 12, duration: 0.35 }, 1.05)
      .from(contenuB2, { autoAlpha: 0, y: 16, duration: 0.25 }, 1.47)
      .set(sourireB2, { autoAlpha: 0 }, 1.9)
      .set(salutB2, { autoAlpha: 1 }, 1.9)
      .fromTo(salutB2, { rotation: -4 }, { rotation: 4, duration: 0.16 }, 1.9)
      .to(salutB2, { rotation: 0, duration: 0.18 }, 2.06);

    // ch-01, scene C
    const timelineC = gsap.timeline({
      scrollTrigger: {
        trigger: sceneC,
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: true,
      },
    });

    timelineC
      .to(etapeC2, { autoAlpha: 1, duration: 0.4, ease: "none" }, 0.25)
      .to(etapeC1, { autoAlpha: 0, duration: 0.1, ease: "none" }, 0.6)
      .from(repasC2, { autoAlpha: 0, y: 16, duration: 0.24 }, 0.67)
      .from(contenuC2, { autoAlpha: 0, duration: 0.22 }, 0.93)
      .to(etapeC2, { autoAlpha: 0, duration: 0.78, ease: "none" }, 1.24);
  });
}
