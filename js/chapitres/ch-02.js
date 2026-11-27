// chapitre 2
import { decouperTexte } from "../texte.js";

export function animate(section) {
  // ch-02, scene A
  const sceneA = section.querySelector("#ch02-scene-a");
  const etapeA1 = sceneA.querySelector("#ch02-scene-a1");
  const etapeA2 = sceneA.querySelector("#ch02-scene-a2");
  const duelA1 = etapeA1.querySelector(".scene__elements");
  const contenuA1 = etapeA1.querySelector(".scene__contenu");
  const fondA2 = etapeA2.querySelector(".scene-fond");
  const personnagesA2 = etapeA2.querySelector(".scene__elements");
  const demonA2 = personnagesA2.querySelector(".scene-a2__demon");
  const villageoisA2 = personnagesA2.querySelector(".scene-a2__villageois");
  const contenuA2 = etapeA2.querySelector(".scene__contenu");

  // ch-02, scene B
  const sceneB = section.querySelector("#ch02-scene-b");
  const etapeB1 = sceneB.querySelector("#ch02-scene-b1");
  const etapeB2 = sceneB.querySelector("#ch02-scene-b2");
  const fondB1 = etapeB1.querySelector(".scene-fond");
  const villageoisB1 = etapeB1.querySelector(".scene-b1__villageois");
  const contenuB1 = etapeB1.querySelector(".scene__contenu");
  const nappeHaut = etapeB2.querySelector(".scene-b2__nappe--haut");
  const nappeBas = etapeB2.querySelector(".scene-b2__nappe--bas");
  const elfeB2 = etapeB2.querySelector(".scene-b2__elfe");
  const demonB2 = etapeB2.querySelector(".scene-b2__demon");
  const contenuB2 = etapeB2.querySelector(".scene__contenu");
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set([etapeA2, etapeB2], {
      position: "absolute",
      top: 0,
      left: 0,
      autoAlpha: 0,
    });

    // ch-02, scene A
    gsap.set([fondA2, personnagesA2], { scale: 1.18 });

    const texteA1 = decouperTexte(contenuA1, 0.5);
    const texteA2 = decouperTexte(contenuA2, 0.25);
    const timelineA = gsap.timeline({
      scrollTrigger: {
        trigger: sceneA,
        start: "top top",
        end: "+=400%",
        pin: true,
        scrub: true,
      },
    });

    timelineA
      .from(etapeA1, { yPercent: -100, duration: 0.85, ease: "none" }, 0)
      .from(duelA1, { autoAlpha: 0, duration: 0.4, ease: "none" }, 0.9)
      .from(texteA1.mots, texteA1.options, 1.35)
      .to(contenuA1, { autoAlpha: 0, duration: 0.25, ease: "none" }, 2)
      .to(etapeA2, { autoAlpha: 1, duration: 0.6, ease: "none" }, 2)
      .from(demonA2, { autoAlpha: 0, duration: 0.24, ease: "none" }, 2.65)
      .from(villageoisA2, { autoAlpha: 0, y: 32, duration: 0.33, ease: "none" }, 2.9)
      .to(demonA2, { scale: 0.9, duration: 0.28, ease: "none" }, 2.95)
      .from(texteA2.mots, texteA2.options, 3.25)
      .to([fondA2, personnagesA2], { scale: 1, duration: 0.5, ease: "none" }, 3.5);

    // ch-02, scene B
    const texteB1 = decouperTexte(contenuB1, 0.25);
    const texteB2 = decouperTexte(contenuB2, 0.33);
    const timelineB = gsap.timeline({
      scrollTrigger: {
        trigger: sceneB,
        start: "top top",
        end: "+=250%",
        pin: true,
        scrub: true,
      },
    });

    timelineB
      .from(fondB1, { autoAlpha: 0.45, duration: 0.42, ease: "none" }, 0)
      .from(villageoisB1, { autoAlpha: 0, y: 12, duration: 0.32, ease: "none" }, 0.48)
      .from(texteB1.mots, texteB1.options, 0.83)
      .to(contenuB1, { autoAlpha: 0, duration: 0.2, ease: "none" }, 1.27)
      .to(etapeB2, { autoAlpha: 1, duration: 0.44, ease: "none" }, 1.27)
      .to(nappeHaut, { xPercent: 7, duration: 0.57, ease: "none" }, 1.27)
      .to(nappeBas, { xPercent: -7, duration: 0.57, ease: "none" }, 1.27)
      .from(elfeB2, { autoAlpha: 0, x: -48, duration: 0.28, ease: "none" }, 1.86)
      .from(demonB2, { autoAlpha: 0, x: 48, duration: 0.28, ease: "none" }, 1.86)
      .from(texteB2.mots, texteB2.options, 2.17);
  });
}
