(function (Drupal, once) {
  Drupal.behaviors.initJSLinobase = {
    attach: function (context, settings) {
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