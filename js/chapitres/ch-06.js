export function createMedia(chapter) {
  return `
        <!-- SCÈNE A1 -->
        <div id="${chapter.contenu.a1.id}" class="${chapter.contenu.a1.classe}">
          <div class="scene-a1-pin">
            <div class="scene-a1-camera">
              <div class="scene__fond" aria-hidden="true">
                <img src="${chapter.contenu.a1.fond.src}" alt="${chapter.contenu.a1.fond.alt}" width="${chapter.contenu.a1.fond.width}" height="${chapter.contenu.a1.fond.height}" />
              </div>

              <div class="scene__foule">
                <img src="${chapter.contenu.a1.foule.src}" alt="${chapter.contenu.a1.foule.alt}" width="${chapter.contenu.a1.foule.width}" height="${chapter.contenu.a1.foule.height}" />
              </div>

              <div class="scene__ennemi-rouge">
                <img src="${chapter.contenu.a1.ennemiRouge.src}" alt="${chapter.contenu.a1.ennemiRouge.alt}" width="${chapter.contenu.a1.ennemiRouge.width}" height="${chapter.contenu.a1.ennemiRouge.height}" />
              </div>

              <div class="scene__ennemi-bleu">
                <img src="${chapter.contenu.a1.ennemiBleu.src}" alt="${chapter.contenu.a1.ennemiBleu.alt}" width="${chapter.contenu.a1.ennemiBleu.width}" height="${chapter.contenu.a1.ennemiBleu.height}" />
              </div>
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a1.indexTexte]}</p>
            </div>
          </div>
        </div>

        <!-- SCÈNE A2 -->
        <div id="${chapter.contenu.a2.id}" class="${chapter.contenu.a2.classe}">
          <div class="scene-a2-pin">
            <div class="scene-a2-camera">
              <div class="scene__fond" aria-hidden="true">
                <img src="${chapter.contenu.a2.fond.src}" alt="${chapter.contenu.a2.fond.alt}" width="${chapter.contenu.a2.fond.width}" height="${chapter.contenu.a2.fond.height}" />
              </div>

              <div class="scene__elements">
                <img src="${chapter.contenu.a2.silhouettes.src}" alt="${chapter.contenu.a2.silhouettes.alt}" width="${chapter.contenu.a2.silhouettes.width}" height="${chapter.contenu.a2.silhouettes.height}" />
              </div>
            </div>
          </div>
        </div>

        <!-- SCÈNE A3 -->
        <div id="${chapter.contenu.a3.id}" class="${chapter.contenu.a3.classe}">
          <div class="scene-a3-pin">
            <div class="scene-a3-camera">
              <div class="scene__fond" aria-hidden="true">
                <img src="${chapter.contenu.a3.fond.src}" alt="${chapter.contenu.a3.fond.alt}" width="${chapter.contenu.a3.fond.width}" height="${chapter.contenu.a3.fond.height}" />
              </div>

              <div class="scene__elements">
                <img src="${chapter.contenu.a3.silhouettes.src}" alt="${chapter.contenu.a3.silhouettes.alt}" width="${chapter.contenu.a3.silhouettes.width}" height="${chapter.contenu.a3.silhouettes.height}" />
              </div>
            </div>
          </div>
        </div>

        <!-- SCÈNE A4 -->
        <div id="${chapter.contenu.a4.id}" class="${chapter.contenu.a4.classe}">
          <div class="scene-a4-pin">
            <div class="scene__decor" aria-hidden="true">
              <img src="${chapter.contenu.a4.fond.src}" alt="${chapter.contenu.a4.fond.alt}" width="${chapter.contenu.a4.fond.width}" height="${chapter.contenu.a4.fond.height}" />
            </div>

            <div class="scene__ombre" aria-hidden="true">
              <img src="${chapter.contenu.a4.ombre.src}" alt="${chapter.contenu.a4.ombre.alt}" width="${chapter.contenu.a4.ombre.width}" height="${chapter.contenu.a4.ombre.height}" />
            </div>

            <div class="scene__elements">
              <img src="${chapter.contenu.a4.silhouettes.src}" alt="${chapter.contenu.a4.silhouettes.alt}" width="${chapter.contenu.a4.silhouettes.width}" height="${chapter.contenu.a4.silhouettes.height}" />
            </div>

            <div class="scene__contenu chapitre-contenu">
              <p class="texte">${chapter.texte[chapter.contenu.a4.indexTexte]}</p>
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

const urlRefugies = "https://api.worldbank.org/v2/country/AFG;MMR;SDN;UKR/indicator/SM.POP.RHCR.EO?date=2025&format=json&per_page=20";

async function chargerRefugies(section) {
  const statut = section.querySelector(".dataviz__statut");
  let pays;

  statut.textContent = "Chargement…";

  try {
    const reponse = await fetch(urlRefugies);

    if (!reponse.ok) {
      throw new Error("Les données de la Banque mondiale sont indisponibles.");
    }

    const donnees = await reponse.json();

    if (!donnees[1] || !donnees[1].length) {
      throw new Error("Le relevé de la Banque mondiale est vide.");
    }

    pays = ["AFG", "MMR", "SDN", "UKR"].map((code) => {
      const ligne = donnees[1].find((element) => element.countryiso3code === code);

      if (!ligne || typeof ligne.value !== "number" || ligne.date !== "2025") {
        throw new Error("Le relevé de la Banque mondiale est incomplet.");
      }

      return ligne;
    });

    statut.textContent = "";
  } catch (erreur) {
    console.error(erreur);
    pays = [
      { countryiso3code: "AFG", value: 2671560 },
      { countryiso3code: "MMR", value: 1524378 },
      { countryiso3code: "SDN", value: 2820737 },
      { countryiso3code: "UKR", value: 5224131 },
    ];
    statut.textContent = "Hors ligne · relevé du 4 décembre 2026.";
  }

  pays.forEach((ligne) => {
    section.querySelector("#refugies-" + ligne.countryiso3code).textContent = "0,00";
  });

  const observer = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;

      observer.unobserve(entree.target);
      pays.forEach((ligne) => {
        const valeur = section.querySelector("#refugies-" + ligne.countryiso3code);
        animerNombre(valeur, ligne.value / 1000000);
      });
    });
  }, {
    rootMargin: "0px 0px -25% 0px",
  });

  observer.observe(section);
  ScrollTrigger.refresh();
}

function animerNombre(element, cible, duree = 1500) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = cible.toFixed(2).replace(".", ",");
    return;
  }

  const debut = performance.now();

  function avancer(maintenant) {
    const progression = Math.min((maintenant - debut) / duree, 1);
    const ralentissement = 1 - Math.pow(1 - progression, 3);
    element.textContent = (cible * ralentissement).toFixed(2).replace(".", ",");

    if (progression < 1) requestAnimationFrame(avancer);
  }

  requestAnimationFrame(avancer);
}

export function initDataviz(section) {
  if (!section) return;

  const observer = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;

      observer.unobserve(entree.target);
      chargerRefugies(entree.target);
    });
  }, {
    rootMargin: "0px 0px 50% 0px",
  });

  observer.observe(section);
}
