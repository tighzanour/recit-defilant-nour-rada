export function animate(section) {
  const sceneA = section.querySelector("#ch03-scene-a");
  const etapeA1 = sceneA.querySelector("#ch03-scene-a1");
  const etapeA2 = sceneA.querySelector("#ch03-scene-a2");
  const fumeeA1 = etapeA1.querySelector(".scene-a1__fumee");
  const contenuA1 = etapeA1.querySelector(".scene__contenu");
  const contenuA2 = etapeA2.querySelector(".scene__contenu");

  const sceneB = section.querySelector("#ch03-scene-b");
  const etapeB1 = sceneB.querySelector("#ch03-scene-b1");
  const etapeB2 = sceneB.querySelector("#ch03-scene-b2");
  const decorB1 = etapeB1.querySelector(".scene__decor");
  const luneB1 = etapeB1.querySelector(".scene-b1__lune");
  const villageB1 = etapeB1.querySelector(".scene-b1__village");
  const contenuB1 = etapeB1.querySelector(".scene__contenu");
  const contenuB2 = etapeB2.querySelector(".scene__contenu");
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set([etapeA2, etapeB2], {
      position: "absolute",
      top: 0,
      left: 0,
      yPercent: 100,
    });

    const timelineA = gsap.timeline({
      scrollTrigger: {
        trigger: sceneA,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: true,
      },
    });

    timelineA
      .from(fumeeA1, { autoAlpha: 0.35, duration: 0.65, ease: "none" }, 0)
      .from(contenuA1, { autoAlpha: 0, duration: 0.65, ease: "none" }, 0.2)
      .to(fumeeA1, { xPercent: 10, yPercent: -6, duration: 1.15, ease: "none" }, 1)
      .to(contenuA1, { autoAlpha: 0, duration: 0.25, ease: "none" }, 2)
      .to(etapeA2, { yPercent: 0, duration: 0.85, ease: "none" }, 2.15)
      .from(contenuA2, { autoAlpha: 0, duration: 0.5, ease: "none" }, 2.5);

    gsap.set(decorB1, { scale: 1.12 });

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
      .from(luneB1, { autoAlpha: 0, duration: 0.4, ease: "none" }, 0)
      .from(villageB1, { autoAlpha: 0, duration: 0.55, ease: "none" }, 0.15)
      .from(contenuB1, { autoAlpha: 0, duration: 0.35, ease: "none" }, 0.65)
      .to(decorB1, { scale: 1, duration: 1, ease: "none" }, 1)
      .to(contenuB1, { autoAlpha: 0, duration: 0.25, ease: "none" }, 2)
      .to(etapeB2, { yPercent: 0, duration: 1, ease: "none" }, 2)
      .from(contenuB2, { autoAlpha: 0, duration: 1, ease: "none" }, 4);
  });
}
