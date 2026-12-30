(() => {
  "use strict";

  const config = Object.freeze({
    url: "https://dhetrhyxwszkwjvoiren.supabase.co",
    publishableKey: "sb_publishable_JWQvrskllJbPgcULe_YE2w_VEJgz57a"
  });

  window.SUPABASE_CONFIG = config;
  window.supabaseClient = null;

  if (
    config.url === "https://VOTRE-PROJET.supabase.co" ||
    config.publishableKey === "COLLER_LA_CLE_PUBLISHABLE_OU_ANON_ICI"
  ) {
    console.warn("Supabase n’est pas configuré : renseigne l’URL du projet et sa clé publique dans supabase-config.js.");
    return;
  }

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.error("Le client Supabase n’a pas été chargé. Vérifie la connexion au CDN Supabase.");
    return;
  }

  window.supabaseClient = window.supabase.createClient(config.url, config.publishableKey);
})();
