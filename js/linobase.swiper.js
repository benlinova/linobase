(function (Drupal, once) {
  Drupal.behaviors.linobaseSwiper = {
    attach(context) {
      once("linobase-swiper", "[data-lb-swiper]", context).forEach((el) => {
        // eslint-disable-next-line no-undef
        new Swiper(el, {
          loop: true,
          slidesPerView: 1,
          spaceBetween: 16,
          pagination: {
            el: el.querySelector(".swiper-pagination"),
            clickable: true,
          },
          navigation: {
            nextEl: el.querySelector(".swiper-button-next"),
            prevEl: el.querySelector(".swiper-button-prev"),
          },
        });
      });
    },
  };
})(Drupal, once);
