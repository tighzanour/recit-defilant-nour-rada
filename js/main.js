import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

import { createNavigation } from "./navigation.js";
import { createProgressBar } from "./progression.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const chapterModules = [ch01, ch02, ch03];

async function loadChapters() {
  const response = await fetch("data/data.json");

  if (!response.ok) {
    throw new Error("Impossible de charger les chapitres.");
  }

  return await response.json();
}

function createChapter(chapter, chapterModule) {
  return `
    <section id="${chapter.id}" class="chapitre ${chapter.contenu.camp}" data-chapitre="${chapter.numero}">
      <h2 class="titre" hidden>${chapter.titre}</h2>
      ${chapterModule.createMedia(chapter)}
    </section>
  `;
}

async function init() {
  const chapters = await loadChapters();
  const recit = document.querySelector("#chapitres-nour");

  recit.innerHTML = chapterModules
    .map((chapterModule, index) => createChapter(chapters[index], chapterModule))
    .join("");

  await document.fonts.ready;

  chapterModules.forEach((chapterModule, index) => {
    const chapter = chapters[index];
    const section = document.getElementById(chapter.id);
    chapterModule.animate(section, chapter);
  });

  ch04.animerTexte(document.querySelector("#chapitre-4"));
  ch05.animerTexte(document.querySelector("#chapitre-5"));
  ch06.animerTexte(document.querySelector("#chapitre-6"));

  ch06.initDataviz(document.querySelector("#dataviz"));

  ScrollTrigger.refresh();
  createNavigation(chapters);
  createProgressBar();
}

init().catch((erreur) => {
  console.error(erreur);
});
