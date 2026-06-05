(function (Drupal, once) {
  Drupal.behaviors.initJSLinobaseAnimations = {
    attach: function (context) {
      // Au tout début du attach, avant tout le reste
      document.body.classList.remove("js-loading");
      if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        return;
      }

      /**
       * PARALLAX
       */
      once("parallax-init", ".parallax", context).forEach(function (bg) {
        const bgImage = window.getComputedStyle(bg).backgroundImage;
        if (!bgImage || bgImage === "none") {
          return;
        }
        gsap.to(bg, {
          backgroundPosition: "50% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: bg.closest(".c-section"),
            scrub: true,
          },
        });
      });

      /**
       * FADE IN (classe .gsFade)
       */
      once("gsFade-init", ".gsFade:not(.cards__grid .gsFade)", context).forEach(
        function (fade) {
          gsap.set(fade, { opacity: 0, y: 40 });
          const duration = (Math.random() * 5 + 5) / 10;
          gsap
            .timeline({
              scrollTrigger: {
                trigger: fade,
                start: "20% bottom",
                toggleActions: "play none none none",
              },
            })
            .to(fade, { opacity: 1, y: 0, duration: duration });
        },
      );

      /**
       * FADE IN EN CASCADE pour les cards (.cards__grid .gsFade)
       */
      once("cards-stagger-init", ".cards__grid", context).forEach(
        function (grid) {
          const cards = grid.querySelectorAll(".gsFade");
          if (!cards.length) return;

          gsap.set(cards, { opacity: 0, y: 50 });

          gsap.to(cards, {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: grid,
              start: "10% bottom",
              toggleActions: "play none none none",
            },
          });
        },
      );

      /**
       * FADE IN FROM LEFT (classe .gsFadeFromLeft)
       */
      once("gsFadeFromLeft-init", ".gsFadeFromLeft", context).forEach(
        function (fade) {
          gsap.set(fade, { opacity: 0, x: -60 });
          gsap
            .timeline({
              scrollTrigger: {
                trigger: fade,
                start: "20% bottom",
                toggleActions: "play reverse play reverse",
              },
            })
            .to(fade, { opacity: 1, x: 0, duration: 0.5 });
        },
      );

      /**
       * TIMELINE — entrée depuis la droite en stagger
       * Une colonne verticale, les items glissent depuis la droite
       */
      once("timeline-init", ".paragraph--timeline__items", context).forEach(
        function (container) {
          const items = container.querySelectorAll(".timeline-item");
          if (!items.length) return;

          gsap.set(items, { opacity: 0, x: 50 });

          gsap.to(items, {
            opacity: 1,
            x: 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: container,
              start: "10% bottom",
              toggleActions: "play none none none",
            },
          });
        },
      );
      once("hero-init", ".c-hero", context).forEach(function (hero) {
        const elements = [
          hero.querySelector(".c-hero__title"),
          hero.querySelector(".c-hero__text"),
          hero.querySelectorAll(".c-hero__point"),
          hero.querySelector(".c-hero__cta"),
          hero.querySelector(".c-hero__media"),
        ].filter(Boolean);

        // Aplatir les NodeList (field_points)
        const targets = [];
        elements.forEach(function (el) {
          if (el instanceof NodeList || el instanceof HTMLCollection) {
            el.forEach(function (item) {
              targets.push(item);
            });
          } else {
            targets.push(el);
          }
        });

        gsap.set(targets, { opacity: 0, y: 30 });

        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.15,
          delay: 0.3,
        });
      });
    }, // attach
  };
})(Drupal, once);
