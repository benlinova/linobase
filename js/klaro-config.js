(function () {
  // Renseigne ici ton ID GTM (tu pourras le surcharger par sous-thème / drupalSettings après)
  var GTM_ID =
    (window.drupalSettings &&
      drupalSettings.linobase &&
      drupalSettings.linobase.gtmId) ||
    "";

  window.klaroConfig = {
    version: 1,
    elementID: "klaro",
    storageMethod: "cookie",
    cookieName: "klaro",
    cookieExpiresAfterDays: 365,
    default: false, // opt-in
    mustConsent: false,
    acceptAll: true,
    hideDeclineAll: false,
    hideLearnMore: false,
    embedded: false,
    noticeAsModal: false, // bandeau bas
    lang: "fr",
    translations: {
      fr: {
        consentNotice: {
          title: "Gestion des cookies",
          description:
            "Nous utilisons des cookies pour mesurer l’audience et améliorer votre expérience. Vous pouvez accepter, refuser ou personnaliser votre choix.",
          learnMore: "Personnaliser",
        },
        consentModal: {
          title: "Préférences de consentement",
          description:
            "Vous pouvez activer ou désactiver les catégories ci-dessous à tout moment.",
        },
        acceptAll: "Tout accepter",
        decline: "Tout refuser",
        save: "Enregistrer",
        close: "Fermer",
        purposes: {
          analytics: "Mesure d’audience",
          marketing: "Marketing",
          external: "Contenus tiers",
        },
      },
    },

    services: [
      {
        name: "gtm",
        title: "Google Tag Manager",
        purposes: ["analytics", "marketing"],
        required: false,
        default: false,

        callback: function (consent) {
          if (!consent) return;
          if (!GTM_ID) return;

          if (window.__gtmLoaded) return;
          window.__gtmLoaded = true;

          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: "klaro_consent",
            klaro_app: "gtm",
            klaro_consent: true,
          });

          var s = document.createElement("script");
          s.async = true;
          s.src =
            "https://www.googletagmanager.com/gtm.js?id=" +
            encodeURIComponent(GTM_ID);
          document.head.appendChild(s);
        },
      },
    ],
  };
        
        
// --- UI helpers (footer link) ---
document.addEventListener('click', function (e) {
  var trigger = e.target.closest('.js-klaro-open');
  if (!trigger) return;

  e.preventDefault();

  if (window.klaro && typeof window.klaro.show === 'function') {
    window.klaro.show();
    return;
  }

  if (window.klaro && typeof window.klaro.showConsentModal === 'function') {
    window.klaro.showConsentModal();
    return;
  }

  console.warn('[Klaro] API not available.');
});        
})();
