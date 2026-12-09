export function createNavigation(chapters) {
  return Vue.createApp({
    data() {
      return {
        chapitreActif: chapters[0].id,
        chapitres: chapters.map((chapter) => ({
          id: chapter.id,
          nom: "Chapitre " + chapter.numero,
        })),
      };
    },
    mounted() {
      const options = {
        rootMargin: "-40% 0px -40% 0px",
      };

      const observateur = new IntersectionObserver((elements) => {
        elements.forEach((element) => {
          if (element.isIntersecting) {
            this.chapitreActif = element.target.id;
          }
        });
      }, options);

      document.querySelectorAll(".chapitre").forEach((chapitre) => {
        observateur.observe(chapitre);
      });
    },
  }).mount("#navigation-chapitres");
}
