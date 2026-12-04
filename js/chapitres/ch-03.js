// chapitre 3
export function animate(section) {
  // ch-03, scene A
  const sceneA = section.querySelector("#ch03-scene-a");
  const etapeA1 = sceneA.querySelector("#ch03-scene-a1");
  const etapeA2 = sceneA.querySelector("#ch03-scene-a2");
  const fumeeA1 = etapeA1.querySelector(".scene-a1__fumee");
  const personnagesA1 = etapeA1.querySelector(".scene__elements");
  const elfeA1 = etapeA1.querySelector(".scene-a1__elfe");
  const contenuA1 = etapeA1.querySelector(".scene__contenu");
  const personnagesA2 = etapeA2.querySelector(".scene__elements");
  const attenteA2 = etapeA2.querySelector(".scene-a2__attente");
  const gesteA2 = etapeA2.querySelector(".scene-a2__geste");
  const prisonniersA2 = etapeA2.querySelector(".scene-a2__prisonniers");
  const contenuA2 = etapeA2.querySelector(".scene__contenu");

  // ch-03, scene B
  const sceneB = section.querySelector("#ch03-scene-b");
  const etapeB1 = sceneB.querySelector("#ch03-scene-b1");
  const etapeB2 = sceneB.querySelector("#ch03-scene-b2");
  const planB1 = etapeB1.querySelector(".scene-b1__plan");
  const villageB1 = etapeB1.querySelector(".scene-b1__village");
  const luneB1 = etapeB1.querySelector(".scene-b1__lune");
  const flammesB1 = etapeB1.querySelector(".scene-b1__flammes");
  const fouleB1 = etapeB1.querySelector(".scene-b1__foule");
  const contenuB1 = etapeB1.querySelector(".scene__contenu");
  const fouleB2 = etapeB2.querySelector(".scene__elements");
  const contenuB2 = etapeB2.querySelector(".scene__contenu");
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set([etapeA2, etapeB2], {
      position: "absolute",
      top: 0,
      left: 0,
      yPercent: 100,
    });

    // ch-03, scene A
    gsap.set(attenteA2, { autoAlpha: 1 });
    gsap.set(gesteA2, { autoAlpha: 0 });

    const texteA1 = SplitText.create(contenuA1.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });
    const texteA2 = SplitText.create(contenuA2.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });

    const timelineA = gsap.timeline({
      scrollTrigger: {
        trigger: sceneA,
        start: "top top",
        end: "+=550%",
        pin: true,
        scrub: true,
      },
    });

    timelineA
      .from(fumeeA1, { autoAlpha: 0.35, duration: 0.6, ease: "none" }, 0)
      .from(personnagesA1, { autoAlpha: 0, duration: 0.3, ease: "none" }, 0.64)
      .from(texteA1.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.17,
        stagger: 0.17 / texteA1.words.length,
        ease: "none",
      }, 0.98)
      .to(elfeA1, { x: "55vw", duration: 1.28, ease: "none" }, 1.38)
      .to(fumeeA1, { xPercent: 10, yPercent: -6, duration: 1.28, ease: "none" }, 1.38)
      .to(contenuA1, { autoAlpha: 0, duration: 0.25, ease: "none" }, 2.46)
      .to(etapeA2, { yPercent: 0, duration: 0.6, ease: "none" }, 2.72)
      .from(personnagesA2, { autoAlpha: 0, duration: 0.36, ease: "none" }, 3.36)
      .from(texteA2.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.17,
        stagger: 0.17 / texteA2.words.length,
        ease: "none",
      }, 3.76)
      .to(attenteA2, { autoAlpha: 0, duration: 0.14, ease: "none" }, 4.18)
      .to(gesteA2, { autoAlpha: 1, duration: 0.14, ease: "none" }, 4.18)
      .to(prisonniersA2, { xPercent: -112, yPercent: 16, duration: 1, ease: "none" }, 4.5);

    // ch-03, scene B
    gsap.set(planB1, { scale: 1.12 });

    const texteB1 = SplitText.create(contenuB1.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });
    const texteB2 = SplitText.create(contenuB2.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });

    const timelineB = gsap.timeline({
      scrollTrigger: {
        trigger: sceneB,
        start: "top top",
        end: "+=500%",
        pin: true,
        scrub: true,
      },
    });

    timelineB
      .from(villageB1, { autoAlpha: 0, duration: 0.4, ease: "none" }, 0)
      .from(luneB1, { autoAlpha: 0, duration: 0.36, ease: "none" }, 0.44)
      .from(flammesB1, { autoAlpha: 0, duration: 0.4, ease: "none" }, 0.62)
      .from(fouleB1, { autoAlpha: 0, duration: 0.3, ease: "none" }, 1.08)
      .from(texteB1.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.16,
        stagger: 0.16 / texteB1.words.length,
        ease: "none",
      }, 1.42)
      .to(planB1, { scale: 1, duration: 1, ease: "none" }, 1.85)
      .to(contenuB1, { autoAlpha: 0, duration: 0.2, ease: "none" }, 2.72)
      .to(etapeB2, { yPercent: 0, duration: 0.64, ease: "none" }, 2.92)
      .from(fouleB2, { autoAlpha: 0, duration: 0.36, ease: "none" }, 3.61)
      .to(fouleB2, { y: -22, duration: 0.2, ease: "none" }, 4.03)
      .to(fouleB2, { y: 0, duration: 0.22, ease: "none" }, 4.23)
      .from(texteB2.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.175,
        stagger: 0.175 / texteB2.words.length,
        ease: "none",
      }, 4.65);
  });
}
