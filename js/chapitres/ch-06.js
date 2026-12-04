export function animerTexte(section) {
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
