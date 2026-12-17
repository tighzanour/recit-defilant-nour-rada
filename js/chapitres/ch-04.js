
// Cette fonction construit les scènes du chapitre avec les images du fichier JSON.
export function createMedia(chapter) {
  return `
        <!-- ==================== A1 ==================== -->
        <!-- Scène A1 : village rouge, habitants et texte. -->
        <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
          <div class="scene__decor" aria-hidden="true">
            <img src="${chapter.contenu.a1.fond.src}" alt="${chapter.contenu.a1.fond.alt}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" />
          </div>

          <!-- Les habitants sont placés devant le décor. -->
          <div class="scene__elements">
            <img
              class="${chapter.contenu.a1.habitants.classe}"
              src="${chapter.contenu.a1.habitants.src}"
              alt="${chapter.contenu.a1.habitants.alt}"
              width="${chapter.contenu.a1.habitants.width}"
              height="${chapter.contenu.a1.habitants.height}"
            />
          </div>

          <!-- Texte de narration de la scène A1. -->
          <div class="scene__contenu chapitre-contenu">
            <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
          </div>
        </div>

        <!-- ==================== A2 ==================== -->
        <!-- Scène A2 : la mère et l'enfant dans le cadre épinglé par GSAP. -->
        <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
          <div class="scene-a2-pin">
            <div class="scene__decor" aria-hidden="true">
              <img src="${chapter.contenu.a2.fond.src}" alt="${chapter.contenu.a2.fond.alt}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" />
            </div>

            <!-- LA MÈRE -->
            <div class="scene__mere">
              <img src="${chapter.contenu.a2.mere.src}" alt="${chapter.contenu.a2.mere.alt}" width="${chapter.contenu.a2.mere.width}" height="${chapter.contenu.a2.mere.height}" />
            </div>

            <!-- L'ENFANT : son déplacement est animé par GSAP. -->
            <div class="scene__enfant">
              <img src="${chapter.contenu.a2.enfant.src}" alt="${chapter.contenu.a2.enfant.alt}" width="${chapter.contenu.a2.enfant.width}" height="${chapter.contenu.a2.enfant.height}" />
            </div>

            <!-- Texte de narration de la scène A2. -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a2.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ==================== A3 ==================== -->
        <!-- Scène A3 : le guerrier passe devant sa famille. -->
        <div id="${chapter.contenu.a3.id}" class="${chapter.contenu.a3.classe}">
          <div class="scene__elements" aria-hidden="true">
            <img src="${chapter.contenu.a3.fond.src}" alt="${chapter.contenu.a3.fond.alt}" width="${chapter.contenu.a3.fond.width}" height="${chapter.contenu.a3.fond.height}" />
          </div>

          <!-- Image de la famille. -->
          <div class="scene__famille" aria-hidden="true">
            <img src="${chapter.contenu.a3.famille.src}" alt="${chapter.contenu.a3.famille.alt}" width="${chapter.contenu.a3.famille.width}" height="${chapter.contenu.a3.famille.height}" />
          </div>

          <!-- Image du guerrier. -->
          <div class="scene__hero">
            <img src="${chapter.contenu.a3.guerrier.src}" alt="${chapter.contenu.a3.guerrier.alt}" width="${chapter.contenu.a3.guerrier.width}" height="${chapter.contenu.a3.guerrier.height}" />
          </div>

          <!-- Texte de narration de la scène A3. -->
          <div class="scene__contenu chapitre-contenu">
            <p class="texte">${chapter.texte[chapter.contenu.a3.indexTexte]}</p>
          </div>
        </div>

        <!-- ==================== A4 ==================== -->
        <!-- Scène A4 : le guerrier hésite devant son choix. -->
        <div id="${chapter.contenu.a4.id}" class="${chapter.contenu.a4.classe}">
          <div class="scene__decor" aria-hidden="true">
            <img src="${chapter.contenu.a4.guerrier.src}" alt="${chapter.contenu.a4.guerrier.alt}" width="${chapter.contenu.a4.guerrier.width}" height="${chapter.contenu.a4.guerrier.height}" />
          </div>

          <!-- Fond de la scène A4. -->
          <div class="scene__elements">
            <img src="${chapter.contenu.a4.fond.src}" alt="${chapter.contenu.a4.fond.alt}" width="${chapter.contenu.a4.fond.width}" height="${chapter.contenu.a4.fond.height}" />
          </div>

          <!-- Texte de narration de la scène A4. -->
          <div class="scene__contenu chapitre-contenu">
            <p class="texte">${chapter.texte[chapter.contenu.a4.indexTexte]}</p>
          </div>
        </div>

        <!-- ==================== B1 ==================== -->
        <!-- Scène B1 : le fils quitte sa mère pendant le pin GSAP. -->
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

        <!-- ==================== B3 ==================== -->
        <!-- Scène B3 : la lettre monte pendant le pin GSAP. -->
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


// A1 — APPARITION DU VILLAGE


function animerVillage(section) {

  
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // L'animation se lance seulement si le visiteur accepte les animations.
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // Le village apparaît doucement quand on arrive dans la scène.
    gsap.from(q(".scene--village-rouge"), {
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        toggleActions: "play none none reverse",
        markers: false,
      },
    });

  });
}



// Animations du chapitre 4


// Toutes les animations du chapitre 4 sont créées ici.
export function animate(section, chapter) {
  if (!section) return;

 
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Les animations sont activées seulement si le mouvement réduit n'est pas demandé.
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    /*
       A2
        */

    // Je récupère la scène, son cadre et l'enfant à animer.
    const sceneA2 = q(".scene--attaque-village")[0];
    const pinA2 = q(".scene-a2-pin")[0];
    const enfant = q(".scene__enfant")[0];

    if (sceneA2 && pinA2 && enfant) {

      
      const tlA2 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneA2, 
          start: "top top", 
          end: "+=400%", 
          pin: pinA2, 
          scrub: 1, 
          markers: false, 
        },
      });

      // Je garde les petits mouvements verticaux de l'animation originale.
      tlA2.to(enfant, {
        x: "-11.25vw",
        y: "-1vh",
        duration: 0.5,
        ease: "none",
      }, 0.5);

      tlA2.to(enfant, {
        x: "-22.5vw",
        y: "0vh",
        duration: 0.5,
        ease: "none",
      }, 1);

      tlA2.to(enfant, {
        x: "-33.75vw",
        y: "-1vh",
        duration: 0.5,
        ease: "none",
      }, 1.5);

      tlA2.to(enfant, {
        x: "-45vw",
        y: "0vh",
        duration: 0.5,
        ease: "none",
      }, 2);

      
      tlA2.to({}, { duration: 0.5 });
    }


    /* 
       B1
        */

    
    const sceneB1 = q(".scene--adieux")[0];
    const pinB1 = q(".scene-b1-pin")[0];
    const fils = q(".scene__fils-quitte")[0];

    if (sceneB1 && pinB1 && fils) {

    
      const tlB1 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneB1, 
          start: "top top", 
          end: "+=400%", 
          pin: pinB1, 
          scrub: 1, 
          markers: false, 
        },
      });

      // Le cadre apparaît progressivement au début de la scène.
      tlB1.fromTo(pinB1,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "none" },
        0
      );

      tlB1.to(fils, {
        x: "-44vw",
        duration: 4,
        ease: "none",
      }, 1);

      // La dernière partie du pin laisse la scène en place avant la suite.
      tlB1.to({}, { duration: 1 });
    }


    /* 
       B3
       */

    
    const sceneB3 = q(".scene--lettre-armee")[0];
    const pinB3 = q(".scene-b3-pin")[0];
    const lettre = q(".scene__lettre")[0];

    if (sceneB3 && pinB3 && lettre) {

      // La lettre monte pendant que le cadre reste épinglé.
      const tlB3 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneB3, // Élément qui déclenche le pin.
          start: "top top", // Le pin commence en haut de l'écran.
          end: "+=400%",
          pin: pinB3, 
          scrub: 1, 
          markers: false, 
        },
      });

      
      // GSAP retire seulement le décalage vertical de 90vh.
      tlB3.to(lettre, {
        y: "-35vh",
        duration: 2.88,
        ease: "none",
      }, 1);

      // La scène disparaît vers la fin de son pin.
      tlB3.to(pinB3, {
        opacity: 0,
        duration: 1,
        ease: "none",
      }, 4);

      // Petite pause à la fin de la timeline.
      tlB3.to({}, { duration: 1 });
    }


    /* 
       texte
       */

   
    section.querySelectorAll(".scene").forEach((scene) => {

      // Je récupère le paragraphe de chaque scène.
      const paragraphe = scene.querySelector(".scene__contenu .texte");
      if (!paragraphe) return;

      // SplitText sépare le texte en mots pour pouvoir les animer individuellement.
      const texte = SplitText.create(paragraphe, {
        type: "words",
        mask: "words",
      });

      // Les mots apparaissent progressivement selon le défilement.
      gsap.from(texte.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.125,
        stagger: 0.125 / texte.words.length,
        ease: "none",
        scrollTrigger: {
          trigger: scene, // Chaque scène déclenche l'animation de son texte.
          start: "top 45%", // L'animation commence lorsque le haut de la scène arrive à 45% de l'écran.
          end: "top top", // Elle se termine lorsque le haut de la scène atteint le haut de l'écran.
          scrub: true, // L'apparition des mots suit directement le défilement.
        },
      });
    });

  });
}