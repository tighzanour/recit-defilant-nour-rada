export function createProgressBar() {
  return Vue.createApp({
    data() {
      return { progress: 0 };
    },
    methods: {
      updateProgress() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.progress = max > 0 ? window.scrollY / max : 0;
      },
    },
    mounted() {
      this.updateProgress();
      window.addEventListener("scroll", this.updateProgress);
    },
  }).mount("#barre-progression");
}
