const navigation = Vue.createApp({

  data() {
    return {
      chapitreActif: "chapitre-1",

      chapitres: [
        { id: "chapitre-1", nom: "Chapitre 1" },
        { id: "chapitre-2", nom: "Chapitre 2" },
        { id: "chapitre-3", nom: "Chapitre 3" },
        { id: "chapitre-4", nom: "Chapitre 4" },
        { id: "chapitre-5", nom: "Chapitre 5" },
        { id: "chapitre-6", nom: "Chapitre 6" }
      ]
    };
  },

  mounted() {
    const options = {
      rootMargin: "-40% 0px -40% 0px"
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
  }

});

navigation.mount("#navigation-chapitres");