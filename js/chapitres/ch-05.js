export function createMedia(chapter) {
  return `
        <!-- SCÈNE A1 -->
        <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
          <div class="scene-ch05-pin">
            <div class="scene__fond-bleu" aria-hidden="true">
              <img src="${chapter.contenu.a1.fond.src}" alt="${chapter.contenu.a1.fond.alt}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" />
            </div>

            <div class="scene__rouge_guerrier_a1">
              <img src="${chapter.contenu.a1.guerrier.src}" alt="${chapter.contenu.a1.guerrier.alt}" width="${chapter.contenu.a1.guerrier.width}" height="${chapter.contenu.a1.guerrier.height}" />
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- SCÈNE A2 -->
        <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
          <div class="scene-a2-pin">
            <!-- FOND -->
            <div class="scene__fond" aria-hidden="true">
              <img src="${chapter.contenu.a2.fond.src}" alt="${chapter.contenu.a2.fond.alt}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" />
            </div>

            <div class="scene__guerrier-feu">
              <img src="${chapter.contenu.a2.guerrier.src}" alt="${chapter.contenu.a2.guerrier.alt}" width="${chapter.contenu.a2.guerrier.width}" height="${chapter.contenu.a2.guerrier.height}" />
            </div>

            <!-- TEXTE -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a2.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- SCÈNE B1 -->
        <div id="${chapter.contenu.b1.id}" class="${chapter.contenu.b1.classe}">
          <div class="scene-b1-pin">
            <div class="scene__plancher" aria-hidden="true">
              <img src="${chapter.contenu.b1.sol.src}" alt="${chapter.contenu.b1.sol.alt}" width="${chapter.contenu.b1.sol.width}" height="${chapter.contenu.b1.sol.height}" />
            </div>

            <div class="scene__epee">
              <img src="${chapter.contenu.b1.epee.src}" alt="${chapter.contenu.b1.epee.alt}" width="${chapter.contenu.b1.epee.width}" height="${chapter.contenu.b1.epee.height}" />
            </div>

            <div class="scene__lutin">
              <img src="${chapter.contenu.b1.elfe.src}" alt="${chapter.contenu.b1.elfe.alt}" width="${chapter.contenu.b1.elfe.width}" height="${chapter.contenu.b1.elfe.height}" />
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b1.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- SCÈNE B2 -->
        <div id="${chapter.contenu.b2.id}" class="${chapter.contenu.b2.classe}">
          <div class="scene-b2-pin">
            <div class="scene__fond" aria-hidden="true">
              <img src="${chapter.contenu.b2.fond.src}" alt="${chapter.contenu.b2.fond.alt}" width="${chapter.contenu.b2.fond.width}" height="${chapter.contenu.b2.fond.height}" />
            </div>

            <div class="scene__guerrier-mort">
              <img src="${chapter.contenu.b2.guerrier.src}" alt="${chapter.contenu.b2.guerrier.alt}" width="${chapter.contenu.b2.guerrier.width}" height="${chapter.contenu.b2.guerrier.height}" />
            </div>

            <div class="scene__lutin-fuie">
              <img src="${chapter.contenu.b2.elfe.src}" alt="${chapter.contenu.b2.elfe.alt}" width="${chapter.contenu.b2.elfe.width}" height="${chapter.contenu.b2.elfe.height}" />
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b2.indexTexte]}</p>
            </div>
          </div>
        </div>
      `;
}

export function animate(section, chapter) {
  if (!section) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    section.querySelectorAll(".scene").forEach((scene) => {
      const paragraphe = scene.querySelector(".scene__contenu .texte");

      if (!paragraphe) return;

      const texte = SplitText.create(paragraphe, {
        type: "words",
        mask: "words",
      });

      gsap.from(texte.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.125,
        stagger: 0.125 / texte.words.length,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top 45%",
          end: "top top",
          scrub: true,
        },
      });
    });
  });
}
