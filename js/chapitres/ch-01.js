export function createMedia() {
  return "";
}

export function animate(section) {
  const titreElement = section.querySelector(".titre");
  const texteElement = section.querySelector(".texte");
  const villageElement = section.querySelector(".village-parallaxe");
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // zoom out (normalement zoom in mais out rend mieux)
    gsap.fromTo(
      villageElement,
      {
        scale: 1.5,
      },
      {
        scale: 1,
        ease: "none",

        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          markers: true,
        },
      },
    );

    // splitext
    const titre = SplitText.create(titreElement, {
      type: "words, chars",
    });

    const texte = SplitText.create(texteElement, {
      type: "lines",
      mask: "lines",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        toggleActions: "play none none reverse",
        markers: true,
      },
    });

    tl.from(titre.chars, {
      y: 40,
      opacity: 0,
      stagger: 0.04,
      duration: 0.5,
    }).from(texte.lines, {
      yPercent: 100,
      stagger: 0.2,
      duration: 0.6,
    });

    animerTransitionNeige();
  });
}

function animerTransitionNeige() {
  const sceneA2 = document.querySelector("#ch01-scene-a2");
  const sceneB1 = document.querySelector("#ch01-scene-b1");
  const sceneB2 = document.querySelector("#ch01-scene-b2");

  const neigeA2 = sceneA2?.querySelector(".neige-transition--a2");
  const neigeB1 = sceneB1?.querySelector(".neige-transition--b1");
  const neigeB2 = sceneB2?.querySelector(".neige-transition--b2");
  const contenuB1 = sceneB1?.querySelector(".scene-b1__contenu");

  if (sceneA2 && neigeA2) {
    gsap.fromTo(
      neigeA2,
      {
        opacity: 0,
        yPercent: -10,
      },
      {
        opacity: 1,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: sceneA2,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      },
    );
  }

  if (sceneB1 && neigeB1 && contenuB1) {
    const timelineB1 = gsap.timeline({
      scrollTrigger: {
        trigger: sceneB1,
        start: "top top",
        end: "+=150%",
        scrub: 1,
        pin: true,
      },
    });

    timelineB1
      .fromTo(
        neigeB1,
        {
          opacity: 1,
          yPercent: -10,
        },
        {
          opacity: 1,
          yPercent: 10,
          duration: 1,
          ease: "none",
        },
      )
      .fromTo(
        contenuB1,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        0.35,
      );
  }

  if (sceneB2 && neigeB2) {
    gsap.fromTo(
      neigeB2,
      {
        opacity: 1,
        yPercent: -10,
      },
      {
        opacity: 0,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: sceneB2,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      },
    );
  }
}
