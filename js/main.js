import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";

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

ScrollTrigger.refresh();
createProgressBar();
