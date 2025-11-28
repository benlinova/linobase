(function (Drupal, once) {
  Drupal.behaviors.linobaseSwiper = {
    attach(context) {
      once("linobase-swiper", ".swiper", context).forEach(function (swiperEl) {
        swiper = new Swiper(swiperEl, {
          //spaceBetween: 30,
          autoplay: {
            delay: 25000,
          },
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
          pagination: {
            el: ".swiper-pagination",
            clickable: true,
          },
        });
      });
    },
  };
})(Drupal, once);
(function (Drupal, once) {
  Drupal.behaviors.initJSLinobase = {
    attach: function (context, settings) {
      // En option si ce n’est pas déjà fait ailleurs
      // if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      //   gsap.registerPlugin(ScrollTrigger);
      // }

      /**
       * PARALLAX
       */
      once("parallax-init", ".parallax", context).forEach(function (
        section,
        i
      ) {
        const bg = section.querySelector(".paragraph--type--section");
        if (!bg) {
          return;
        }

        gsap.to(bg, {
          backgroundPosition: "50% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            scrub: true,
            // markers: true,
          },
        });
      });

      /**
       * FADE IN (classe .gsFade)
       */
      once("gsFade-init", ".gsFade", context).forEach(function (fade) {
        gsap.set(fade, {
          opacity: 0,
          y: 300,
        });

        const duration = (Math.random() * 5 + 5) / 10;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: fade,
            start: "20% bottom",
            scrub: false,
            // markers: true,
            toggleActions: "play none none none",
          },
        });

        tl.to(fade, {
          opacity: 1,
          y: 0,
          duration: duration,
        });
      });

      /**
       * FADE IN (classe .gsFadeFromLeft)
       * NB : tu utilises un décalage vertical (y), pas horizontal.
       */
      once("gsFadeFromLeft-init", ".gsFadeFromLeft", context).forEach(function (
        fade
      ) {
        gsap.set(fade, {
          opacity: 0,
          y: 300,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: fade,
            start: "20% bottom",
            scrub: false,
            // markers: true,
            toggleActions: "play reverse play reverse",
          },
        });

        tl.to(fade, {
          opacity: 1,
          y: 0,
          duration: 0.5,
        });
      });

      /**
       * Bootstrap Tooltips
       */
      once("tooltip-init", '[data-bs-toggle="tooltip"]', context).forEach(
        function (el) {
          // Bootstrap 5 global "bootstrap" attendu.
          new bootstrap.Tooltip(el);
        }
      );
    },
  };
})(Drupal, once);