/**
 * TIMELINE — entrée alternée gauche/droite
 */
once("timeline-init", ".paragraph--timeline__items", context).forEach(
  function (container) {
    const items = container.querySelectorAll(".timeline-item");
    if (!items.length) return;

    items.forEach(function (item, index) {
      const fromLeft = index % 2 === 0;

      gsap.set(item, {
        opacity: 0,
        x: fromLeft ? -60 : 60,
      });

      gsap.to(item, {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "10% bottom",
          toggleActions: "play none none none",
        },
      });
    });
  },
);
