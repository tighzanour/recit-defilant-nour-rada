import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";

import { createProgressBar } from "./progression.js";
import { decouperTexte } from "./texte.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const chapterModules = [ch01, ch02, ch03];
const sections = document.querySelectorAll(".chapitre");

sections.forEach((section, index) => {
  const chapterModule = chapterModules[index];

  if (chapterModule) {
    chapterModule.animate(section);
  }
});

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  document.querySelectorAll("#chapitre-4 .scene__contenu, #chapitre-5 .scene__contenu, #chapitre-6 .scene__contenu").forEach((contenu) => {
    const texte = decouperTexte(contenu, 0.85);
    texte.options.scrollTrigger = {
      trigger: contenu,
      start: "top 80%",
      toggleActions: "play none none reverse",
    };
    gsap.from(texte.mots, texte.options);
  });
});

ScrollTrigger.refresh();
createProgressBar();
