import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

import { createProgressBar } from "./progression.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const chapterModules = [ch01, ch02, ch03];
const sections = document.querySelectorAll(".chapitre");

sections.forEach((section, index) => {
  const chapterModule = chapterModules[index];

  if (chapterModule) {
    chapterModule.animate(section);
  }
});

ch04.animerTexte(document.querySelector("#chapitre-4"));
ch05.animerTexte(document.querySelector("#chapitre-5"));
ch06.animerTexte(document.querySelector("#chapitre-6"));

ch06.initDataviz(document.querySelector("#dataviz"));

ScrollTrigger.refresh();
createProgressBar();
