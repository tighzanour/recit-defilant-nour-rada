// chapitre 1
// construit les scènes du village avec les images et les textes du json
export function createMedia(chapter) {
  return `
        <!-- ch-01, scene a -->
        <div id="ch01-scene-a" class="scene">
          <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
            <div class="scene__decor">
              <img class="${chapter.contenu.a1.fond.classe}" src="${chapter.contenu.a1.fond.src}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" alt="${chapter.contenu.a1.fond.alt}" />
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
            </div>
          </div>

          <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
            <div class="scene__decor">
              <img class="${chapter.contenu.a2.fond.classe}" src="${chapter.contenu.a2.fond.src}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" alt="${chapter.contenu.a2.fond.alt}" />
              <div class="scene__neige">
                <img class="${chapter.contenu.a2.neige.classe}" src="${chapter.contenu.a2.neige.src}" width="${chapter.contenu.a2.neige.width}" height="${chapter.contenu.a2.neige.height}" alt="${chapter.contenu.a2.neige.alt}" />
              </div>
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a2.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ch-01, scene b -->
        <div id="ch01-scene-b" class="scene">
          <div id="${chapter.contenu.b1.id}" class="${chapter.contenu.b1.classe}">
            <div class="scene__decor">
              <img class="${chapter.contenu.b1.fondLointain.classe}" src="${chapter.contenu.b1.fondLointain.src}" width="${chapter.contenu.b1.fondLointain.width}" height="${chapter.contenu.b1.fondLointain.height}" alt="${chapter.contenu.b1.fondLointain.alt}" />
              <img class="${chapter.contenu.b1.fond.classe}" src="${chapter.contenu.b1.fond.src}" width="${chapter.contenu.b1.fond.width}" height="${chapter.contenu.b1.fond.height}" alt="${chapter.contenu.b1.fond.alt}" />
            </div>
            <div class="scene__elements">
              <img
                class="${chapter.contenu.b1.famille.classe}"
                src="${chapter.contenu.b1.famille.src}"
                width="${chapter.contenu.b1.famille.width}"
                height="${chapter.contenu.b1.famille.height}"
                alt="${chapter.contenu.b1.famille.alt}"
              />
            </div>
            <div class="scene__neige" aria-hidden="true">
              <img class="${chapter.contenu.b1.neige.classe}" src="${chapter.contenu.b1.neige.src}" width="${chapter.contenu.b1.neige.width}" height="${chapter.contenu.b1.neige.height}" alt="${chapter.contenu.b1.neige.alt}" />
            </div>
          </div>

          <div id="${chapter.contenu.b2.id}" class="${chapter.contenu.b2.classe}">
            <div class="scene__decor" aria-hidden="true">
              <img class="${chapter.contenu.b2.fond.classe}" src="${chapter.contenu.b2.fond.src}" width="${chapter.contenu.b2.fond.width}" height="${chapter.contenu.b2.fond.height}" alt="${chapter.contenu.b2.fond.alt}" />
            </div>
            <div class="scene__elements">
              <img class="${chapter.contenu.b2.pere.classe}" src="${chapter.contenu.b2.pere.src}" width="${chapter.contenu.b2.pere.width}" height="${chapter.contenu.b2.pere.height}" alt="${chapter.contenu.b2.pere.alt}" />
              <div class="scene-b2__enfant" role="img" aria-label="${chapter.contenu.b2.enfantDescription}">
                <img
                  class="${chapter.contenu.b2.enfantPomme.classe}"
                  src="${chapter.contenu.b2.enfantPomme.src}"
                  width="${chapter.contenu.b2.enfantPomme.width}"
                  height="${chapter.contenu.b2.enfantPomme.height}"
                  alt="${chapter.contenu.b2.enfantPomme.alt}"
                />
                <img class="${chapter.contenu.b2.enfantSalut.classe}" src="${chapter.contenu.b2.enfantSalut.src}" width="${chapter.contenu.b2.enfantSalut.width}" height="${chapter.contenu.b2.enfantSalut.height}" alt="${chapter.contenu.b2.enfantSalut.alt}" />
                <img class="${chapter.contenu.b2.coeur.classe}" src="${chapter.contenu.b2.coeur.src}" width="${chapter.contenu.b2.coeur.width}" height="${chapter.contenu.b2.coeur.height}" alt="${chapter.contenu.b2.coeur.alt}" />
              </div>
            </div>
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b2.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ch-01, scene c -->
        <div id="ch01-scene-c" class="scene">
          <div id="${chapter.contenu.c1.id}" class="${chapter.contenu.c1.classe}">
            <div class="scene__decor">
              <img class="${chapter.contenu.c1.fond.classe}" src="${chapter.contenu.c1.fond.src}" width="${chapter.contenu.c1.fond.width}" height="${chapter.contenu.c1.fond.height}" alt="${chapter.contenu.c1.fond.alt}" />
            </div>
            <div class="scene__elements" aria-hidden="true"></div>
          </div>

          <div id="${chapter.contenu.c2.id}" class="${chapter.contenu.c2.classe}">
            <div class="scene__decor">
              <img class="${chapter.contenu.c2.fond.classe}" src="${chapter.contenu.c2.fond.src}" width="${chapter.contenu.c2.fond.width}" height="${chapter.contenu.c2.fond.height}" alt="${chapter.contenu.c2.fond.alt}" />
            </div>
            <div class="scene__elements">
              <img
                class="${chapter.contenu.c2.repas.classe}"
                src="${chapter.contenu.c2.repas.src}"
                width="${chapter.contenu.c2.repas.width}"
                height="${chapter.contenu.c2.repas.height}"
                alt="${chapter.contenu.c2.repas.alt}"
              />
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.c2.indexTexte]}</p>
            </div>
          </div>
        </div>
      `;
}

export function animate(section, chapter) {
  // ch-01, scene a
  const sceneA = section.querySelector("#ch01-scene-a");
  const etapeA1 = sceneA.querySelector("#ch01-scene-a1");
  const etapeA2 = sceneA.querySelector("#ch01-scene-a2");
  const fondA1 = etapeA1.querySelector(".scene-fond");
  const contenuA1 = etapeA1.querySelector(".scene__contenu");
  const neigeA2 = etapeA2.querySelector(".scene__neige");
  const contenuA2 = etapeA2.querySelector(".scene__contenu");

  // ch-01, scene b
  const sceneB = section.querySelector("#ch01-scene-b");
  const etapeB1 = sceneB.querySelector("#ch01-scene-b1");
  const etapeB2 = sceneB.querySelector("#ch01-scene-b2");
  const fondB1 = etapeB1.querySelector(".scene-b1__fond");
  const familleB1 = etapeB1.querySelector(".scene-b1__famille");
  const coeurB2 = etapeB2.querySelector(".scene-b2__coeur");
  const sourireB2 = etapeB2.querySelector(".scene-b2__sourire");
  const salutB2 = etapeB2.querySelector(".scene-b2__salut");
  const contenuB2 = etapeB2.querySelector(".scene__contenu");

  // ch-01, scene c
  const sceneC = section.querySelector("#ch01-scene-c");
  const etapeC1 = sceneC.querySelector("#ch01-scene-c1");
  const etapeC2 = sceneC.querySelector("#ch01-scene-c2");
  const repasC2 = etapeC2.querySelector(".scene-c2__repas");
  const contenuC2 = etapeC2.querySelector(".scene__contenu");

  const mm = gsap.matchMedia();

  // garde les scènes en ordre sur mobile et en mouvement réduit
  mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.set([etapeA2, etapeB2, etapeC2], {
      position: "absolute",
      top: 0,
      left: 0,
      autoAlpha: 0,
    });

    gsap.set(salutB2, { autoAlpha: 0 });

    // ch-01, scene a
    // fait apparaître les mots pendant qu'on se rapproche du village
    const texteA1 = SplitText.create(contenuA1.querySelector(".texte"), {
      type: "words",
      mask: "words",
    });

    // garde le village à l'écran le temps de passer de la vue de loin aux maisons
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
      .from(
        texteA1.words,
        {
          yPercent: 100,
          opacity: 0,
          duration: 0.125,
          stagger: 0.125 / texteA1.words.length,
          ease: "none",
        },
        0.18,
      )
      .to(contenuA1, { autoAlpha: 0, duration: 0.15, ease: "none" }, 0.45)
      .to(etapeA2, { autoAlpha: 1, duration: 0.27, ease: "none" }, 0.55)
      .from(neigeA2, { opacity: 0, duration: 0.25, ease: "none" }, 0.66)
      .from(contenuA2.querySelector(".texte"), { opacity: 0, duration: 0.175, ease: "none" }, 0.84);

    // ch-01, scene b
    // laisse le temps de voir la famille avant que l'enfant fasse signe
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
      .from(contenuB2.querySelector(".texte"), { opacity: 0, duration: 0.243, ease: "none" }, 1.47)
      .set(sourireB2, { autoAlpha: 0 }, 1.9)
      .set(salutB2, { autoAlpha: 1 }, 1.9)
      .fromTo(salutB2, { rotation: -4 }, { rotation: 4, duration: 0.16 }, 1.9)
      .to(salutB2, { rotation: 0, duration: 0.18 }, 2.06);

    // ch-01, scene c
    // passe de la maison vue de dehors au repas pour finir sur un moment calme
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
      .from(contenuC2.querySelector(".texte"), { opacity: 0, duration: 0.213, ease: "none" }, 0.93)
      .to(etapeC2, { autoAlpha: 0, duration: 0.78, ease: "none" }, 1.24);
  });
}
