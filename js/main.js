import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const chapterModules = [ch01, ch02];
const sections = document.querySelectorAll(".chapitre");

sections.forEach((section, index) => {
  const chapterModule = chapterModules[index];

  if (chapterModule) {
    chapterModule.animate(section);
  }
});

ScrollTrigger.refresh();
