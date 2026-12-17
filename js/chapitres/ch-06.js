// Cette fonction construit les scènes du chapitre 6 avec les images du fichier JSON.
export function createMedia(chapter) {
  return `
        <!-- ==================== A1 ==================== -->
        <!-- SCÈNE A1 : la bataille finale. -->
        <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
          <!-- Cadre qui reste à l'écran pendant le pin GSAP. -->
          <div class="scene-a1-pin">

            <!-- Caméra qui regroupe les éléments de la bataille. -->
            <div class="scene-a1-camera">

              <!-- Fond de la bataille. -->
              <div class="scene__fond" aria-hidden="true">
                <img src="${chapter.contenu.a1.fond.src}" alt="${chapter.contenu.a1.fond.alt}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" />
              </div>

              <!-- Foule placée au centre de la scène. -->
              <div class="scene__foule">
                <img src="${chapter.contenu.a1.foule.src}" alt="${chapter.contenu.a1.foule.alt}" width="${chapter.contenu.a1.foule.width}" height="${chapter.contenu.a1.foule.height}" />
              </div>

              <!-- Ennemi rouge qui avance avec GSAP. -->
              <div class="scene__ennemi-rouge">
                <img src="${chapter.contenu.a1.ennemiRouge.src}" alt="${chapter.contenu.a1.ennemiRouge.alt}" width="${chapter.contenu.a1.ennemiRouge.width}" height="${chapter.contenu.a1.ennemiRouge.height}" />
              </div>

              <!-- Ennemi bleu qui avance avec GSAP. -->
              <div class="scene__ennemi-bleu">
                <img src="${chapter.contenu.a1.ennemiBleu.src}" alt="${chapter.contenu.a1.ennemiBleu.alt}" width="${chapter.contenu.a1.ennemiBleu.width}" height="${chapter.contenu.a1.ennemiBleu.height}" />
              </div>
            </div>

            <!-- Texte de narration de la scène A1. -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- ==================== A2 ==================== -->
        <!-- SCÈNE A2 : zoom sur les points mauves. -->
        <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
          <!-- Cadre de la scène qui reste épinglé avec GSAP. -->
          <div class="scene-a2-pin">

            <!-- Caméra qui permet de zoomer sur les éléments. -->
            <div class="scene-a2-camera">

              <!-- Fond de la scène A2. -->
              <div class="scene__fond" aria-hidden="true">
                <img src="${chapter.contenu.a2.fond.src}" alt="${chapter.contenu.a2.fond.alt}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" />
              </div>

              <!-- Silhouettes et points mauves au-dessus du fond. -->
              <div class="scene__elements">
                <img src="${chapter.contenu.a2.silhouettes.src}" alt="${chapter.contenu.a2.silhouettes.alt}" width="${chapter.contenu.a2.silhouettes.width}" height="${chapter.contenu.a2.silhouettes.height}" />
              </div>
            </div>
          </div>
        </div>

        <!-- ==================== A3 ==================== -->
        <!-- SCÈNE A3 : zoom plus rapproché sur le plan. -->
        <div id="${chapter.contenu.a3.id}" class="${chapter.contenu.a3.classe}">
          <!-- Cadre de la scène qui reste épinglé avec GSAP. -->
          <div class="scene-a3-pin">

            <!-- Caméra qui gère le zoom sur le plan. -->
            <div class="scene-a3-camera">

              <!-- Fond de la scène A3. -->
              <div class="scene__fond" aria-hidden="true">
                <img src="${chapter.contenu.a3.fond.src}" alt="${chapter.contenu.a3.fond.alt}" width="${chapter.contenu.a3.fond.width}" height="${chapter.contenu.a3.fond.height}" />
              </div>

              <!-- Silhouettes placées au-dessus du fond. -->
              <div class="scene__elements">
                <img src="${chapter.contenu.a3.silhouettes.src}" alt="${chapter.contenu.a3.silhouettes.alt}" width="${chapter.contenu.a3.silhouettes.width}" height="${chapter.contenu.a3.silhouettes.height}" />
              </div>
            </div>
          </div>
        </div>

        <!-- ==================== A4 ==================== -->
        <!-- SCÈNE A4 : révélation des silhouettes et de leur ombre. -->
        <div id="${chapter.contenu.a4.id}" class="${chapter.contenu.a4.classe}">
          <!-- Cadre qui reste à l'écran pendant le pin GSAP. -->
          <div class="scene-a4-pin">

            <!-- Fond de la révélation. -->
            <div class="scene__decor" aria-hidden="true">
              <img src="${chapter.contenu.a4.fond.src}" alt="${chapter.contenu.a4.fond.alt}" width="${chapter.contenu.a4.fond.width}" height="${chapter.contenu.a4.fond.height}" />
            </div>

            <!-- Ombre qui remonte avec GSAP. -->
            <div class="scene__ombre" aria-hidden="true">
              <img src="${chapter.contenu.a4.ombre.src}" alt="${chapter.contenu.a4.ombre.alt}" width="${chapter.contenu.a4.ombre.width}" height="${chapter.contenu.a4.ombre.height}" />
            </div>

            <!-- Silhouettes qui apparaissent depuis le bas avec GSAP. -->
            <div class="scene__elements">
              <img src="${chapter.contenu.a4.silhouettes.src}" alt="${chapter.contenu.a4.silhouettes.alt}" width="${chapter.contenu.a4.silhouettes.width}" height="${chapter.contenu.a4.silhouettes.height}" />
            </div>

            <!-- Texte de narration de la scène A4. -->
            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a4.indexTexte]}</p>
            </div>
          </div>
        </div>
      `;
}



// Animations du chapitre 6


// Toutes les animations du chapitre 6 sont créées ici.
export function animate(section, chapter) {
  if (!section) return;

  // Je sélectionne les éléments seulement dans le chapitre 6.
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Les animations se lancent seulement si le visiteur accepte les animations.
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    /* 
       A1
        */

    // Je récupère la scène, le cadre, la caméra et les deux ennemis.
    const sceneA1 = q(".scene--bataille-finale")[0];
    const pinA1 = q(".scene-a1-pin")[0];
    const cameraA1 = q(".scene-a1-camera")[0];
    const ennemiBleu = q(".scene__ennemi-bleu")[0];
    const ennemiRouge = q(".scene__ennemi-rouge")[0];

    if (sceneA1 && pinA1 && cameraA1 && ennemiBleu && ennemiRouge) {

      // La caméra s'ouvre puis fait un zoom sur la bataille.
      const tlA1 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneA1, // Élément qui déclenche le pin.
          start: "top top", // Le pin commence quand le haut de la scène atteint le haut de l'écran.
          end: "+=200%", // La scène reste épinglée pendant deux écrans de défilement.
          pin: pinA1, // GSAP garde le cadre de la scène à l'écran.
          scrub: 1, // Les animations suivent le défilement avec un léger délai.
          markers: false, // Les repères de début et de fin sont cachés.
        },
      });

      // Au début, la caméra apparaît légèrement, puis elle continue à zoomer.
      tlA1.to(cameraA1, {
        opacity: 1,
        scale: 1.03,
        duration: 0.12,
        ease: "none",
      }, 0);

      
      tlA1.to(cameraA1, {
        scale: 1.45,
        duration: 0.88,
        ease: "none",
      }, 0.12);

      
      tlA1.to(ennemiBleu, {
        left: "35%",
        duration: 1,
        ease: "none",
      }, 0);

      tlA1.to(ennemiRouge, {
        right: "35%",
        duration: 1,
        ease: "none",
      }, 0);
    }


    /* 
       A2
       */

    // Je récupère la scène, son cadre et sa caméra.
    const sceneA2 = q("#ch06-scene-a2")[0];
    const pinA2 = q(".scene-a2-pin")[0];
    const cameraA2 = q(".scene-a2-camera")[0];

    if (sceneA2 && pinA2 && cameraA2) {

      
      const tlA2 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneA2, 
          start: "top top", 
          end: "+=200%", 
          pin: pinA2, 
          scrub: 1, 
          markers: false, 
        },
      });

      // La caméra effectue un zoom progressif.
      tlA2.to(cameraA2, {
        scale: 1.2,
        duration: 1,
        ease: "none",
      });
    }


    /*
       A3
       */

    
    const sceneA3 = q("#ch06-scene-a3")[0];
    const pinA3 = q(".scene-a3-pin")[0];
    const cameraA3 = q(".scene-a3-camera")[0];

    if (sceneA3 && pinA3 && cameraA3) {

      // Le zoom est plus fort pour montrer le plan de plus près.
      const tlA3 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneA3, 
          start: "top top", 
          end: "+=200%", 
          pin: pinA3, 
          scrub: 1, 
          markers: false, 
        },
      });

      // Le zoom commence à 1.2 et se rapproche jusqu'à 2.5.
      tlA3.fromTo(cameraA3,
        { scale: 1.2 },
        {
          scale: 2.5,
          duration: 1,
          ease: "none",
        }
      );
    }


    /* 
       A4
        */

    
    const sceneA4 = q(".scene--revelation-mauve")[0];
    const pinA4 = q(".scene-a4-pin")[0];
    const silhouettesA4 = q(".scene--revelation-mauve .scene__elements")[0];
    const ombreA4 = q(".scene__ombre")[0];
    const decorA4 = q(".scene__decor")[0];

    if (sceneA4 && pinA4 && silhouettesA4 && ombreA4 && decorA4) {

      // La scène dure 250% de défilement, comme son ancienne hauteur de 350vh.
      // Les durées de la timeline servent à placer les animations dans ce défilement.
      const tlA4 = gsap.timeline({
        scrollTrigger: {
          trigger: sceneA4, 
          start: "top top", 
          end: "+=250%", 
          pin: pinA4, 
          scrub: 1,
          markers: false, 
        },
      });

      // Les silhouettes remontent depuis le bas.
      tlA4.to(silhouettesA4, {
        y: "30vh",
        duration: 55,
        ease: "none",
      }, 20);

      // Elles deviennent visibles au début de leur montée.
      tlA4.to(silhouettesA4, {
        opacity: 1,
        duration: 8.25,
        ease: "none",
      }, 20);

      // L'ombre remonte aussi, mais elle apparaît un peu plus tard.
      tlA4.to(ombreA4, {
        y: "10vh",
        duration: 55,
        ease: "none",
      }, 20);

      // L'ombre devient progressivement visible.
      tlA4.to(ombreA4, {
        opacity: 0.9,
        duration: 8.25,
        ease: "none",
      }, 28.25);

      // Le décor reste visible un moment, puis il s'efface.
      tlA4.to({}, { duration: 42.25 }, 20);
      tlA4.to(decorA4, {
        opacity: 0,
        duration: 13,
        ease: "none",
      }, 62.25);

      // La scène complète disparaît à la toute fin.
      tlA4.to(pinA4, {
        opacity: 0,
        duration: 15,
        ease: "none",
      }, 85);
    }


    /*
       Texte */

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
          trigger: scene, 
          start: "top 45%", 
          end: "top top", 
          scrub: true, 
        },
      });
    });

  });
}



// Dataviz


// Adresse de l’API qui donne les chiffres de réfugiés pour la dataviz.
const urlRefugies = "https://api.worldbank.org/v2/country/AFG;MMR;SDN;UKR/indicator/SM.POP.RHCR.EO?date=2025&format=json&per_page=20";


// Je récupère les chiffres et je prévois des valeurs de secours si l’API ne répond pas.
async function chargerRefugies(section) {
  const statut = section.querySelector(".dataviz__statut");
  let pays;

  // J'affiche un message pendant le chargement des données.
  statut.textContent = "Chargement…";

  try {
    // Je demande les données à l'API de la Banque mondiale.
    const reponse = await fetch(urlRefugies);

    // Je vérifie si la requête a bien fonctionné.
    if (!reponse.ok) {
      throw new Error("Les données de la Banque mondiale sont indisponibles.");
    }

    // Je transforme la réponse en données JSON.
    const donnees = await reponse.json();

    // Je vérifie que l'API a bien retourné des données.
    if (!donnees[1] || !donnees[1].length) {
      throw new Error("Le relevé de la Banque mondiale est vide.");
    }

    // Je récupère les données des quatre pays.
    pays = ["AFG", "MMR", "SDN", "UKR"].map((code) => {
      const ligne = donnees[1].find((element) => element.countryiso3code === code);

      // Je vérifie que chaque pays possède une valeur pour 2025.
      if (!ligne || typeof ligne.value !== "number" || ligne.date !== "2025") {
        throw new Error("Le relevé de la Banque mondiale est incomplet.");
      }

      return ligne;
    });

    // Je retire le message de chargement quand les données sont reçues.
    statut.textContent = "";
  } catch (erreur) {
    // Si l'API ne fonctionne pas, j'affiche les valeurs de secours.
    console.error(erreur);
    pays = [
      { countryiso3code: "AFG", value: 2671560 },
      { countryiso3code: "MMR", value: 1524378 },
      { countryiso3code: "SDN", value: 2820737 },
      { countryiso3code: "UKR", value: 5224131 },
    ];

    // J'indique que les chiffres affichés proviennent des données de secours.
    statut.textContent = "Hors ligne · relevé du 4 décembre 2026.";
  }

  // Les chiffres commencent à zéro avant leur animation.
  pays.forEach((ligne) => {
    section.querySelector("#refugies-" + ligne.countryiso3code).textContent = "0,00";
  });

  // Je surveille l'arrivée de la section pour lancer l'animation des chiffres.
  const observer = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;

      // Je désactive l'observation après la première apparition.
      observer.unobserve(entree.target);

      // Je lance l'animation de chaque chiffre.
      pays.forEach((ligne) => {
        const valeur = section.querySelector("#refugies-" + ligne.countryiso3code);
        animerNombre(valeur, ligne.value / 1000000);
      });
    });
  }, {
    rootMargin: "0px 0px -25% 0px",
  });

  // L'observateur surveille la section de la dataviz.
  observer.observe(section);

  // Je demande à GSAP de recalculer les positions après le chargement des données.
  ScrollTrigger.refresh();
}

// Animation des chiffres

// Le chiffre monte progressivement au lieu d’apparaître d’un seul coup.
function animerNombre(element, cible, duree = 1500) {

  // Si le visiteur préfère réduire les animations, le chiffre apparaît directement.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = cible.toFixed(2).replace(".", ",");
    return;
  }

  // Je récupère le moment où l'animation commence.
  const debut = performance.now();

  function avancer(maintenant) {

    // Je calcule la progression de l'animation entre 0 et 1.
    const progression = Math.min((maintenant - debut) / duree, 1);

    // Je ralentis progressivement l'animation vers la fin.
    const ralentissement = 1 - Math.pow(1 - progression, 3);

    // J'affiche le chiffre avec deux décimales et une virgule.
    element.textContent = (cible * ralentissement).toFixed(2).replace(".", ",");

    // Je continue l'animation tant que le chiffre n'a pas atteint sa valeur finale.
    if (progression < 1) requestAnimationFrame(avancer);
  }

  // Je lance l'animation du chiffre.
  requestAnimationFrame(avancer);
}

// Affichage de la dataviz

// La dataviz démarre seulement quand on approche de sa section.
export function initDataviz(section) {
  if (!section) return;

  // Je surveille l'arrivée de la section dans l'écran.
  const observer = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;

      // Je désactive l'observation après son premier déclenchement.
      observer.unobserve(entree.target);

      // Je lance la récupération des données de la dataviz.
      chargerRefugies(entree.target);
    });
  }, {
    rootMargin: "0px 0px 50% 0px",
  });

  // L'observateur surveille la section avant de charger les données.
  observer.observe(section);
}