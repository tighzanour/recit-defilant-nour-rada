export function animate(section) {
  const sceneA = section.querySelector("#ch02-scene-a");
  const etapeA1 = sceneA.querySelector("#ch02-scene-a1");
  const etapeA2 = sceneA.querySelector("#ch02-scene-a2");
  const contenuA1 = etapeA1.querySelector(".scene__contenu");
  const contenuA2 = etapeA2.querySelector(".scene__contenu");
  const fondA2 = etapeA2.querySelector(".scene-fond");

  const sceneB = section.querySelector("#ch02-scene-b");
  const etapeB1 = sceneB.querySelector("#ch02-scene-b1");
  const etapeB2 = sceneB.querySelector("#ch02-scene-b2");
  const fondB1 = etapeB1.querySelector(".scene-fond");
  const contenuB1 = etapeB1.querySelector(".scene__contenu");
  const contenuB2 = etapeB2.querySelector(".scene__contenu");
  const nappeHaut = etapeB2.querySelector(".scene-b2__nappe--haut");
  const nappeBas = etapeB2.querySelector(".scene-b2__nappe--bas");
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set([etapeA2, etapeB2], {
      position: "absolute",
      top: 0,
      left: 0,
      autoAlpha: 0,
    });

    gsap.set(fondA2, { scale: 1.18 });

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
      .from(etapeA1, { yPercent: -100, duration: 1, ease: "none" }, 0)
      .from(contenuA1, { autoAlpha: 0, duration: 1, ease: "none" }, 1)
      .to(contenuA1, { autoAlpha: 0, duration: 0.25, ease: "none" }, 2)
      .to(etapeA2, { autoAlpha: 1, duration: 1, ease: "none" }, 2)
      .from(contenuA2, { autoAlpha: 0, duration: 0.75, ease: "none" }, 2.25)
      .to(fondA2, { scale: 1, duration: 1, ease: "none" }, 3);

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
      .from(fondB1, { autoAlpha: 0.45, duration: 0.65, ease: "none" }, 0)
      .from(contenuB1, { autoAlpha: 0, duration: 0.65, ease: "none" }, 0.15)
      .to(contenuB1, { autoAlpha: 0, duration: 0.25, ease: "none" }, 1)
      .to(etapeB2, { autoAlpha: 1, duration: 0.65, ease: "none" }, 1)
      .to(nappeHaut, { xPercent: 7, duration: 1, ease: "none" }, 1)
      .to(nappeBas, { xPercent: -7, duration: 1, ease: "none" }, 1)
      .from(contenuB2, { autoAlpha: 0, y: 55, duration: 0.75, ease: "none" }, 1.25);
  });
}
