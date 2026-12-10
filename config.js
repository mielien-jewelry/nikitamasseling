/* ============================================================
   CONFIG — alles wat je zelf moet invullen staat in dit bestand.
   Pas een waarde aan, sla op, klaar. Je hoeft nergens anders te zijn.
   ============================================================ */
window.SITE = {
  /* --- 1. PLACEHOLDERS: vul deze in ------------------------- */
  email: "contact@nikitamasseling.com",                     // bijv. "hallo@nikitamasseling.com"
  kofiUrl: "KOFI_URL",                 // bijv. "https://ko-fi.com/nikitamasseling"
  instagramHandle: "nikitamasseling",    // zonder @, bijv. "nikitamasseling"

  /* --- 2. Vaste links --------------------------------------- */
  tiktokHandle: "nikitamasseling",
  moaiUrl: "https://moaithebrand.com?sca_ref=12484037.cF4WWWBnthUSU",

  /* --- 2b. Affiliate-codes (pagina "Spullen") ---------------
     Leeg laten = links werken gewoon, maar zonder commissie.     */
  affiliate: {
    amazonTag: "nikitamasseli-21",                   // bijv. "nikitamassel-21" (Amazon PartnerNet)
    bolSiteId: "1567756"                    // bijv. "1234567" (bol Affiliate Programma)
  },

  /* --- 3. Foto's: vervang de bestanden in /assets ----------- */
  images: {
    hero: "assets/hero.jpg",           // liggend, min. 2000px breed
    about: "assets/about.jpg",         // staand, jij + Bailey
    moai: "assets/moai.jpg"            // staand, jij op je sup
  },

  /* --- 4. Design: "editorial" | "kust" | "zonsondergang" | "zee" */
  design: "editorial",

  /* --- 5. Statistieken voor de mediakit --------------------- */
  stats: {
    date:        { nl: "10 dec 2026", en: "10 Dec 2026" },
    igViews:     { nl: "1,85M",       en: "1.85M" },   // Instagram Insights, laatste 90 dagen
    igFollowers: { nl: "6.724",       en: "6,724" },
    followers:   { nl: "5.061",       en: "5,061" },   // TikTok
    ttViews:     { nl: "502K",        en: "502K" }     // TikTok Analytics, 30 sep t/m 8 dec 2026
  },

  /* --- 6. TikTok-video's ------------------------------------
     Video toevoegen: kopieer een regel en plak het nummer uit de
     TikTok-link (…/video/DIT_NUMMER) bij id.                    */
  videos: [
    { id: "7696551344705899809", views: { nl: "204K",  en: "204K"  },
      nl: "Een dagje met klusjes",            en: "A day of van chores" },
    { id: "7699129890343243040", views: { nl: "76,5K", en: "76.5K" },
      nl: "Kusthike naar een verborgen baai", en: "Coastal hike to a hidden bay" },
    { id: "7703204911265205536", views: { nl: "16,3K", en: "16.3K" },
      nl: "Walstroom testen",                 en: "Testing shore power" },
    { id: "7699842492828486944", views: { nl: "12,9K", en: "12.9K" },
      nl: "Regenachtige vanlife-dag",         en: "A rainy vanlife day" }
  ],

  /* --- 7. Instagram-posts -----------------------------------
     Plak hier 3 tot 6 links van je eigen posts of reels, bijv.
     "https://www.instagram.com/p/ABC123/",
     Laat je de lijst leeg, dan toont de site nette lege plekken. */
  instagramPosts: [
    "https://www.instagram.com/p/DgFGGbRCIUa/",
    "https://www.instagram.com/p/Del1eD_iAUe/",
    "https://www.instagram.com/p/DeRo-LviIFF/"
  ]
};
