const navigation = Vue.createApp({

  data() {
    return {
      chapitres: [
        { id: "chapitre-1", nom: "Chapitre 1" },
        { id: "chapitre-2", nom: "Chapitre 2" },
        { id: "chapitre-3", nom: "Chapitre 3" },
        { id: "chapitre-4", nom: "Chapitre 4" },
        { id: "chapitre-5", nom: "Chapitre 5" },
        { id: "chapitre-6", nom: "Chapitre 6" }
      ]
    };
  }

});

navigation.mount("#navigation-chapitres");