// Cette fonction construit les scènes du chapitre 5 avec les images du fichier JSON.
export function createMedia(chapter) {
  return `
        <!-- ==================== A1 ==================== -->
        <!-- SCÈNE A1 : rencontre finale entre les guerriers. -->
        <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
          <!-- Fond bleu de la grotte. -->
          <div class="scene-ch05-pin">
            <div class="scene__fond-bleu" aria-hidden="true">
              <img src="${chapter.contenu.a1.fond.src}" alt="${chapter.contenu.a1.fond.alt}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" />
            </div>

            <!-- Guerrier rouge qui avance pendant le pin GSAP. -->
            <div class="scene__rouge_guerrier_a1">
              <img src="${chapter.contenu.a1.guerrier.src}" alt="${chapter.contenu.a1.guerrier.alt}" width="${chapter.contenu.a1.guerrier.width}" height="${chapter.contenu.a1.guerrier.height}" />
            </div>

            <!-- Texte de narration de la scène A1. -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ==================== A2 ==================== -->
        <!-- SCÈNE A2 : le guerrier blessé. -->
        <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
          <div class="scene-a2-pin">
            <!-- FOND -->
            <div class="scene__fond" aria-hidden="true">
              <img src="${chapter.contenu.a2.fond.src}" alt="${chapter.contenu.a2.fond.alt}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" />
            </div>

            <!-- Guerrier blessé : son zoom arrière est géré par GSAP. -->
            <div class="scene__guerrier-feu">
              <img src="${chapter.contenu.a2.guerrier.src}" alt="${chapter.contenu.a2.guerrier.alt}" width="${chapter.contenu.a2.guerrier.width}" height="${chapter.contenu.a2.guerrier.height}" />
            </div>

            <!-- TEXTE -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a2.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ==================== B1 ==================== -->
        <!-- SCÈNE B1 : le lutin s'approche de l'épée. -->
        <div id="${chapter.contenu.b1.id}" class="${chapter.contenu.b1.classe}">
          <div class="scene-b1-pin">
            <!-- Plancher en arrière-plan. -->
            <div class="scene__plancher" aria-hidden="true">
              <img src="${chapter.contenu.b1.sol.src}" alt="${chapter.contenu.b1.sol.alt}" width="${chapter.contenu.b1.sol.width}" height="${chapter.contenu.b1.sol.height}" />
            </div>

            <!-- Épée placée dans la scène. -->
            <div class="scene__epee">
              <img src="${chapter.contenu.b1.epee.src}" alt="${chapter.contenu.b1.epee.alt}" width="${chapter.contenu.b1.epee.width}" height="${chapter.contenu.b1.epee.height}" />
            </div>

            <!-- Le lutin apparaît et se déplace avec GSAP. -->
            <div class="scene__lutin">
              <img src="${chapter.contenu.b1.elfe.src}" alt="${chapter.contenu.b1.elfe.alt}" width="${chapter.contenu.b1.elfe.width}" height="${chapter.contenu.b1.elfe.height}" />
            </div>

            <!-- Texte de narration de la scène B1. -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b1.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ==================== B2 ==================== -->
        <!-- SCÈNE B2 : le lutin quitte le guerrier. -->
        <div id="${chapter.contenu.b2.id}" class="${chapter.contenu.b2.classe}">
          <div class="scene-b2-pin">
            <!-- Fond de la scène B2. -->
            <div class="scene__fond" aria-hidden="true">
              <img src="${chapter.contenu.b2.fond.src}" alt="${chapter.contenu.b2.fond.alt}" width="${chapter.contenu.b2.fond.width}" height="${chapter.contenu.b2.fond.height}" />
            </div>

            <!-- Guerrier qui reste au sol. -->
            <div class="scene__guerrier-mort">
              <img src="${chapter.contenu.b2.guerrier.src}" alt="${chapter.contenu.b2.guerrier.alt}" width="${chapter.contenu.b2.guerrier.width}" height="${chapter.contenu.b2.guerrier.height}" />
            </div>

            <!-- Le lutin traverse l'écran avec GSAP. -->
            <div class="scene__lutin-fuie">
              <img src="${chapter.contenu.b2.elfe.src}" alt="${chapter.contenu.b2.elfe.alt}" width="${chapter.contenu.b2.elfe.width}" height="${chapter.contenu.b2.elfe.height}" />
            </div>

            <!-- Texte de narration de la scène B2. -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.b2.indexTexte]}</p>
            </div>
          </div>
        </div>
      `;
}



// Animations du chapitre 5


// Toutes les animations du chapitre 5 sont créées ici.
export function animate(section, chapter) {
  if (!section) return;

  // Je sélectionne les éléments seulement dans le chapitre 5.
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Les animations se lancent seulement si le visiteur accepte les animations.
  mm.add("(prefers-reduced-motion: no-preference)", () => {


    /*
       A1
       */

    
    const sceneA1 = q(".scene--rencontre-finale")[0];
    const guerrierA1 = q(".scene__rouge_guerrier_a1")[0];

    if (sceneA1 && guerrierA1) {

      
      const tlA1 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneA1, 
          start: "top top", 
          end: "+=200%", 
          pin: true, // GSAP garde la scène à l'écran.
          scrub: 1, 
          markers: false, // Les repères de début et de fin sont cachés.
        },
      });

      // Le guerrier se déplace vers la gauche.
      tlA1.to(guerrierA1, {
        x: "-57vw",
        duration: 1,
        ease: "none",
      });
    }


    /* 
       A2
       */

    
    const sceneA2 = q(".scene--blessure")[0];
    const fondA2 = q(".scene--blessure .scene__fond img")[0];
    const guerrierA2 = q(".scene--blessure .scene__guerrier-feu")[0];

    if (sceneA2 && fondA2 && guerrierA2) {

      // Le zoom arrière se fait pendant que la scène reste épinglée.
      const tlA2 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneA2, // Élément qui déclenche le pin.
          start: "top top", 
          end: "+=200%", // La scène reste épinglée pendant deux écrans de défilement.
          pin: true, 
          scrub: 1, // Le zoom suit le défilement avec un léger délai.
          markers: false, 
        },
      });

      // Le décor effectue un zoom arrière.
      tlA2.fromTo(
        fondA2,
        { scale: 2.8 },
        {
          scale: 1,
          duration: 1,
          ease: "none",
          transformOrigin: "center center",
        },
        0
      );

      
      tlA2.fromTo(
        guerrierA2,
        { scale: 2.8 },
        {
          scale: 1,
          duration: 1,
          ease: "none",
          transformOrigin: "center bottom",
        },
        0
      );
    }


    /* 
       B1
        */

    
    const sceneB1 = q(".scene--sang-sur-epee")[0];
    const pinB1 = q(".scene-b1-pin")[0];
    const lutinB1 = q(".scene__lutin")[0];

    if (sceneB1 && pinB1 && lutinB1) {

      
      const tlB1 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneB1, 
          start: "top top", 
          end: "+=200%", 
          pin: pinB1, 
          scrub: 1, 
          markers: false, 
        },
      });

      // Le lutin se déplace vers l'épée et grandit légèrement.
      tlB1.fromTo(lutinB1,
        {
          left: "95%",
          top: "76%",
          scale: 1,
        },
        {
          left: "83%",
          top: "40%",
          scale: 1.5,
          duration: 1,
          ease: "none",
        },
        0
      );

      // Dans l'animation originale, il devient visible après le début du mouvement.
      tlB1.fromTo(lutinB1,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "none" },
        0.2
      );
    }


    /* 
       B2
        */

    
    const sceneB2 = q(".scene--mort-du-fils")[0];
    const pinB2 = q(".scene-b2-pin")[0];
    const lutinB2 = q(".scene__lutin-fuie")[0];

    if (sceneB2 && pinB2 && lutinB2) {

      
      const tlB2 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneB2, 
          start: "top top", 
          end: "+=200%", 
          pin: pinB2, 
          scrub: 1, 
          markers: false, 
        },
      });

      
      tlB2.fromTo(lutinB2,
        {
          left: "115%",
          scale: 1,
        },
        {
          left: "25%",
          scale: 1,
          duration: 1,
          ease: "none",
        },
        0
      );

      // Il devient visible au début de sa fuite.
      tlB2.fromTo(lutinB2,
        { opacity: 0 },
        { opacity: 1, duration: 0.15, ease: "none" },
        0
      );
    }


    /* 
       Texte
       */

    // Je garde l'animation des textes du projet comme avant.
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