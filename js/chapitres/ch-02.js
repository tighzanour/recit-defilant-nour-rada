// chapitre 2
// construit les scènes de la confrontation avec les images et les textes du json
export function createMedia(chapter) {
  return `
        <!-- ch-02, scene a -->
        <div id="ch02-scene-a" class="scene">
          <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
            <div class="scene__decor" aria-hidden="true">
              <img class="${chapter.contenu.a1.fond.classe}" src="${chapter.contenu.a1.fond.src}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" alt="${chapter.contenu.a1.fond.alt}" />
            </div>
            <div class="scene__elements">
              <img
                class="${chapter.contenu.a1.duel.classe}"
                src="${chapter.contenu.a1.duel.src}"
                width="${chapter.contenu.a1.duel.width}"
                height="${chapter.contenu.a1.duel.height}"
                alt="${chapter.contenu.a1.duel.alt}"
              />
              <img
                class="${chapter.contenu.a1.duelMobile.classe}"
                src="${chapter.contenu.a1.duelMobile.src}"
                width="${chapter.contenu.a1.duelMobile.width}"
                height="${chapter.contenu.a1.duelMobile.height}"
                alt="${chapter.contenu.a1.duelMobile.alt}"
              />
            </div>
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
            </div>
          </div>

          <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
            <div class="scene__decor" aria-hidden="true">
              <img class="${chapter.contenu.a2.fond.classe}" src="${chapter.contenu.a2.fond.src}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" alt="${chapter.contenu.a2.fond.alt}" />
            </div>
            <div class="scene__elements">
              <img
                class="${chapter.contenu.a2.demon.classe}"
                src="${chapter.contenu.a2.demon.src}"
                width="${chapter.contenu.a2.demon.width}"
                height="${chapter.contenu.a2.demon.height}"
                alt="${chapter.contenu.a2.demon.alt}"
              />
              <img
                class="${chapter.contenu.a2.villageois.classe}"
                src="${chapter.contenu.a2.villageois.src}"
                width="${chapter.contenu.a2.villageois.width}"
                height="${chapter.contenu.a2.villageois.height}"
                alt="${chapter.contenu.a2.villageois.alt}"
              />
            </div>
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a2.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ch-02, scene b -->
        <div id="ch02-scene-b" class="scene">
          <div id="${chapter.contenu.b1.id}" class="${chapter.contenu.b1.classe}">
            <div class="scene__decor" aria-hidden="true">
              <img class="${chapter.contenu.b1.fond.classe}" src="${chapter.contenu.b1.fond.src}" width="${chapter.contenu.b1.fond.width}" height="${chapter.contenu.b1.fond.height}" alt="${chapter.contenu.b1.fond.alt}" />
            </div>
            <div class="scene__elements">
              <img
                class="${chapter.contenu.b1.villageois.classe}"
                src="${chapter.contenu.b1.villageois.src}"
                width="${chapter.contenu.b1.villageois.width}"
                height="${chapter.contenu.b1.villageois.height}"
                alt="${chapter.contenu.b1.villageois.alt}"
              />
            </div>
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b1.indexTexte]}</p>
            </div>
          </div>

          <div id="${chapter.contenu.b2.id}" class="${chapter.contenu.b2.classe}">
            <div class="scene__decor" aria-hidden="true">
              <img class="${chapter.contenu.b2.fumeeHaut.classe}" src="${chapter.contenu.b2.fumeeHaut.src}" width="${chapter.contenu.b2.fumeeHaut.width}" height="${chapter.contenu.b2.fumeeHaut.height}" alt="${chapter.contenu.b2.fumeeHaut.alt}" />
              <img class="${chapter.contenu.b2.fumeeBas.classe}" src="${chapter.contenu.b2.fumeeBas.src}" width="${chapter.contenu.b2.fumeeBas.width}" height="${chapter.contenu.b2.fumeeBas.height}" alt="${chapter.contenu.b2.fumeeBas.alt}" />
            </div>
            <div class="scene__elements">
              <img
                class="${chapter.contenu.b2.elfe.classe}"
                src="${chapter.contenu.b2.elfe.src}"
                width="${chapter.contenu.b2.elfe.width}"
                height="${chapter.contenu.b2.elfe.height}"
                alt="${chapter.contenu.b2.elfe.alt}"
              />
              <img
                class="${chapter.contenu.b2.demon.classe}"
                src="${chapter.contenu.b2.demon.src}"
                width="${chapter.contenu.b2.demon.width}"
                height="${chapter.contenu.b2.demon.height}"
                alt="${chapter.contenu.b2.demon.alt}"
              />
            </div>
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b2.indexTexte]}</p>
            </div>
          </div>
        </div>
      `;
}

export function animate(section, chapter) {
  // ch-02, scene a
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

  // ch-02, scene b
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

  // garde les scènes à la suite sur mobile et en mouvement réduit
  mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.set([etapeA2, etapeB2], {
      position: "absolute",
      top: 0,
      left: 0,
      autoAlpha: 0,
    });

    // ch-02, scene a
    gsap.set([fondA2, personnagesA2], { scale: 1.18 });

    // fait arriver les mots un à un après l'apparition des personnages
    const texteA1 = SplitText.create(contenuA1.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });
    const texteA2 = SplitText.create(contenuA2.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });

    // garde la scène en place pour montrer le duel, puis l'arrivée des villageois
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
      .from(texteA1.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.25,
        stagger: 0.25 / texteA1.words.length,
        ease: "none",
      }, 1.35)
      .to(contenuA1, { autoAlpha: 0, duration: 0.25, ease: "none" }, 2)
      .to(etapeA2, { autoAlpha: 1, duration: 0.6, ease: "none" }, 2)
      .from(demonA2, { autoAlpha: 0, duration: 0.24, ease: "none" }, 2.65)
      .from(villageoisA2, { autoAlpha: 0, y: 32, duration: 0.33, ease: "none" }, 2.9)
      .to(demonA2, { scale: 0.9, duration: 0.28, ease: "none" }, 2.95)
      .from(texteA2.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.125,
        stagger: 0.125 / texteA2.words.length,
        ease: "none",
      }, 3.25)
      .to([fondA2, personnagesA2], { scale: 1, duration: 0.5, ease: "none" }, 3.5);

    // ch-02, scene b
    const texteB1 = SplitText.create(contenuB1.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });
    const texteB2 = SplitText.create(contenuB2.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });

    // fait glisser les calques en sens opposés avant de montrer les adversaires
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
      .from(texteB1.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.125,
        stagger: 0.125 / texteB1.words.length,
        ease: "none",
      }, 0.83)
      .to(contenuB1, { autoAlpha: 0, duration: 0.2, ease: "none" }, 1.27)
      .to(etapeB2, { autoAlpha: 1, duration: 0.44, ease: "none" }, 1.27)
      .to(nappeHaut, { xPercent: 7, duration: 0.57, ease: "none" }, 1.27)
      .to(nappeBas, { xPercent: -7, duration: 0.57, ease: "none" }, 1.27)
      .from(elfeB2, { autoAlpha: 0, x: -48, duration: 0.28, ease: "none" }, 1.86)
      .from(demonB2, { autoAlpha: 0, x: 48, duration: 0.28, ease: "none" }, 1.86)
      .from(texteB2.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.165,
        stagger: 0.165 / texteB2.words.length,
        ease: "none",
      }, 2.17);
  });
}
