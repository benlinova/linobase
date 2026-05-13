/**
 * Linobase – Key figures counter
 * - Animates numbers from 0 to data-target when visible
 * - Runs once per element
 * - Respects prefers-reduced-motion
 */
(function () {
  const SELECTOR = ".c-keyfigure__value[data-target]";

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function clampInt(n) {
    const x = parseInt(n, 10);
    return Number.isFinite(x) ? x : 0;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateValue(el, target, durationMs) {
    if (!el) return;

    // Already done
    if (el.dataset.animated === "1") return;

    el.dataset.animated = "1";

    // Reduced motion: set directly
    if (prefersReducedMotion()) {
      el.textContent = String(target);
      return;
    }

    const start = 0;
    const startTime = performance.now();
    const duration = Math.max(300, durationMs);

    function tick(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(t);
      const value = Math.round(start + (target - start) * eased);

      el.textContent = String(value);

      if (t < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  function initCounters(root) {
    const nodes = (root || document).querySelectorAll(SELECTOR);

    nodes.forEach((el) => {
      const target = clampInt(el.getAttribute("data-target"));
      // duration relative to magnitude (bornée)
      const duration = Math.min(
        1600,
        600 + Math.log10(Math.max(1, target)) * 400,
      );

      // Default initial value
      el.textContent = "0";

      // Store duration/target for observer
      el.dataset.duration = String(Math.round(duration));
      el.dataset.targetInt = String(target);
    });
  }

  function observeCounters() {
    const nodes = document.querySelectorAll(SELECTOR);
    if (!nodes.length) return;

    // Fallback
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((el) => {
        const target = clampInt(
          el.dataset.targetInt || el.getAttribute("data-target"),
        );
        const duration = clampInt(el.dataset.duration || 900);
        animateValue(el, target, duration);
      });
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const target = clampInt(
            el.dataset.targetInt || el.getAttribute("data-target"),
          );
          const duration = clampInt(el.dataset.duration || 900);

          animateValue(el, target, duration);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 },
    );

    nodes.forEach((el) => obs.observe(el));
  }

  // Drupal-friendly init (works even without Drupal behaviors)
  function boot() {
    initCounters(document);
    observeCounters();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
