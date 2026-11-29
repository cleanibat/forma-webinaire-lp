/* FORMA : réglages du lancement, à remplir à un seul endroit.
   Rien de secret ici : ce fichier est public. La clé Make reste dans api/config.php (jamais dans Git). */
(function () {
  /* Bascule automatique vers le live 2 : dimanche 29/11/2026 à 20 h 45, heure de Paris (19 h 45 UTC).
     Avant : live 1 (29 novembre). Après : live 2 (6 décembre). index.html et merci.html renvoient alors
     vers live-6-decembre.html et merci-6-decembre.html. */
  var BASCULE_UTC = Date.UTC(2026, 10, 29, 19, 45, 0);
  var apres = Date.now() >= BASCULE_UTC;
  window.FORMA_CONFIG = {
    // Circuit d'inscription. 'A' = notre formulaire → api/inscription.php → Make (→ API WebinarJam).
    //                        'B' = formulaire intégré WebinarJam (coller son code dans le bloc #wj-embed de index.html).
    MODE: 'B',
    ENDPOINT: 'api/inscription.php',          // script serveur (même domaine que la page)
    PIXEL_ID: '1928513481863228',             // identifiant du Pixel Meta (chiffres uniquement). Vide = aucun Pixel.
    WHATSAPP_URL: 'https://chat.whatsapp.com/CKqmeaBs4MM5EXpwpUhDx0', // lien d'invitation de la Communauté WhatsApp du live
    LIEN_RDV: '',                             // volontairement vide : l'adresse iClosed est dans candidature.html (hors Git) pour qu'elle n'apparaisse nulle part avant le live
    BASCULE_UTC: BASCULE_UTC,
    APRES_BASCULE: apres,
    LIVE_UTC: apres ? Date.UTC(2026, 11, 6, 19, 0, 0)    // live 2 : dimanche 6/12/2026 20 h, heure de Paris
                    : Date.UTC(2026, 10, 29, 19, 0, 0),  // live 1 : dimanche 29/11/2026 20 h, heure de Paris
    LIVE_NOM: apres ? 'Live 6 décembre' : 'Live 29 novembre',            // nom envoyé à Meta avec le Lead (Pixel)
    UTM_CAMPAIGN: apres ? 'cleanscale-live-6dec' : 'cleanscale-live-29nov', // campagne déduite quand un clic Meta arrive sans UTM
    CONSENT_VERSION: 'consent-v7-2026-11-24'  // à changer si le texte des cases change
  };
})();
