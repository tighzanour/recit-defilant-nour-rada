export function createMedia(chapter) {
  return `
        <!-- ==================== A1 ==================== -->
        <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
          <div class="scene__decor" aria-hidden="true">
            <img src="${chapter.contenu.a1.fond.src}" alt="${chapter.contenu.a1.fond.alt}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" />
          </div>

          <div class="scene__elements">
            <img
              class="${chapter.contenu.a1.habitants.classe}"
              src="${chapter.contenu.a1.habitants.src}"
              alt="${chapter.contenu.a1.habitants.alt}"
              width="${chapter.contenu.a1.habitants.width}"
              height="${chapter.contenu.a1.habitants.height}"
            />
          </div>

          <div class="scene__contenu chapitre-contenu">
            <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
          </div>
        </div>

        <!-- SCÈNE A2 -->
        <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
          <div class="scene-a2-pin">
            <div class="scene__decor" aria-hidden="true">
              <img src="${chapter.contenu.a2.fond.src}" alt="${chapter.contenu.a2.fond.alt}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" />
            </div>

            <!-- LA MÈRE -->
            <div class="scene__mere">
              <img src="${chapter.contenu.a2.mere.src}" alt="${chapter.contenu.a2.mere.alt}" width="${chapter.contenu.a2.mere.width}" height="${chapter.contenu.a2.mere.height}" />
            </div>

            <!-- L'ENFANT -->
            <div class="scene__enfant">
              <img src="${chapter.contenu.a2.enfant.src}" alt="${chapter.contenu.a2.enfant.alt}" width="${chapter.contenu.a2.enfant.width}" height="${chapter.contenu.a2.enfant.height}" />
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a2.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- SCÈNE A3 -->
        <div id="${chapter.contenu.a3.id}" class="${chapter.contenu.a3.classe}">
          <div class="scene__elements" aria-hidden="true">
            <img src="${chapter.contenu.a3.fond.src}" alt="${chapter.contenu.a3.fond.alt}" width="${chapter.contenu.a3.fond.width}" height="${chapter.contenu.a3.fond.height}" />
          </div>

          <div class="scene__famille" aria-hidden="true">
            <img src="${chapter.contenu.a3.famille.src}" alt="${chapter.contenu.a3.famille.alt}" width="${chapter.contenu.a3.famille.width}" height="${chapter.contenu.a3.famille.height}" />
          </div>

          <div class="scene__hero">
            <img src="${chapter.contenu.a3.guerrier.src}" alt="${chapter.contenu.a3.guerrier.alt}" width="${chapter.contenu.a3.guerrier.width}" height="${chapter.contenu.a3.guerrier.height}" />
          </div>

          <div class="scene__contenu chapitre-contenu">
            <p class="texte">${chapter.texte[chapter.contenu.a3.indexTexte]}</p>
          </div>
        </div>
        <!-- SCÈNE A4 -->
        <div id="${chapter.contenu.a4.id}" class="${chapter.contenu.a4.classe}">
          <div class="scene__decor" aria-hidden="true">
            <img src="${chapter.contenu.a4.guerrier.src}" alt="${chapter.contenu.a4.guerrier.alt}" width="${chapter.contenu.a4.guerrier.width}" height="${chapter.contenu.a4.guerrier.height}" />
          </div>

          <div class="scene__elements">
            <img src="${chapter.contenu.a4.fond.src}" alt="${chapter.contenu.a4.fond.alt}" width="${chapter.contenu.a4.fond.width}" height="${chapter.contenu.a4.fond.height}" />
          </div>

          <div class="scene__contenu chapitre-contenu">
            <p class="texte">${chapter.texte[chapter.contenu.a4.indexTexte]}</p>
          </div>
        </div>

        <!-- SCÈNE B1 -->
        <div id="${chapter.contenu.b1.id}" class="${chapter.contenu.b1.classe}">
          <div class="scene-b1-pin">
            <!-- LE FILS QUI QUITTE -->
            <div class="scene__fils-quitte" aria-hidden="true">
              <img src="${chapter.contenu.b1.fils.src}" alt="${chapter.contenu.b1.fils.alt}" width="${chapter.contenu.b1.fils.width}" height="${chapter.contenu.b1.fils.height}" />
            </div>

            <!-- LA MÈRE QUI PLEURE -->
            <div class="scene__mere-pleure" aria-hidden="true">
              <img src="${chapter.contenu.b1.mere.src}" alt="${chapter.contenu.b1.mere.alt}" width="${chapter.contenu.b1.mere.width}" height="${chapter.contenu.b1.mere.height}" />
            </div>

            <!-- DÉCOR -->
            <div class="scene__decor" aria-hidden="true">
              <img src="${chapter.contenu.b1.fond.src}" alt="${chapter.contenu.b1.fond.alt}" width="${chapter.contenu.b1.fond.width}" height="${chapter.contenu.b1.fond.height}" />
            </div>

            <!-- TEXTE -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b1.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- SCÈNE B3 -->
        <div id="${chapter.contenu.b3.id}" class="${chapter.contenu.b3.classe}">
          <div class="scene-b3-pin">
            <!-- LETTRE DE L'ARMÉE -->
            <div class="scene__lettre" aria-hidden="true">
              <img src="${chapter.contenu.b3.lettre.src}" alt="${chapter.contenu.b3.lettre.alt}" width="${chapter.contenu.b3.lettre.width}" height="${chapter.contenu.b3.lettre.height}" />
            </div>

            <!-- FOND -->
            <div class="scene__fond" aria-hidden="true">
              <img src="${chapter.contenu.b3.fond.src}" alt="${chapter.contenu.b3.fond.alt}" width="${chapter.contenu.b3.fond.width}" height="${chapter.contenu.b3.fond.height}" />
            </div>

            <!-- TEXTE -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b3.indexTexte]}</p>
            </div>
          </div>
        </div>
      `;
}


function animerVillage(section) {

  // Sélectionner les éléments dans le chapitre 4
  const q = gsap.utils.selector(section);

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // Apparition progressive de la scène A1
    gsap.from(q(".scene--village-rouge"), {
      opacity: 0,
      duration: 1,

      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        toggleActions: "play none none reverse",
        markers: true,
      },
    });

  });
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
