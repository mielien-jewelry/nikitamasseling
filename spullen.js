/* ============================================================
   SPULLEN — alles wat ik in de bus gebruik.
   Alleen echte productpagina's, geen zoekresultaten.
   Product toevoegen: kopieer een regel binnen een groep.
     a:   Amazon-productcode (ASIN, staat in de link na /dp/)
     b:   volledige bol-productlink (https://www.bol.com/nl/nl/p/...)
     url: andere winkel + shop: naam (mag naast a of b: dan twee knoppen). Obelink-links worden vervangen door
          TradeTracker-links zodra Obelink haar goedkeurt.
   Je Amazon- en bol-code vul je één keer in, in config.js.
   Gecontroleerd op 5 dec 2026: elke link opent een product dat te koop is.
   ============================================================ */
window.SPULLEN = [
  { nl: "Stroom", en: "Power", items: [
    { nl: "Victron Lithium NG 12,8 V 200 Ah", en: "Victron Lithium NG 12.8 V 200 Ah", b: "https://www.bol.com/nl/nl/p/victron-lifepo4-accu-12-8v-200ah-ng-bat512120620/9300000225009049/" },
    { nl: "Victron MultiPlus-II 12/3000 (omvormer + lader)", en: "Victron MultiPlus-II 12/3000 (inverter + charger)", a: "B098F6SDR5", b: "https://www.bol.com/nl/nl/p/victron-multiplus-ii-12-3000-120-32-230v/9300000039111009/" },
    { nl: "Victron SmartSolar MPPT 100/50", en: "Victron SmartSolar MPPT 100/50", a: "B073ZJ43L1", b: "https://www.bol.com/nl/nl/p/victron-smartsolar-mppt-100-50/9200000090864642/" },
    { nl: "Victron Orion XS 12/12-50 (laden tijdens het rijden)", en: "Victron Orion XS 12/12-50 (charging while driving)", a: "B0CWYWQGBF", b: "https://www.bol.com/nl/nl/p/victron-orion-xs-12-12-50a-dc-dc-acculader-ori121217050/9300000230969738/" },
    { nl: "Victron SmartShunt 500 A (accumonitor)", en: "Victron SmartShunt 500 A (battery monitor)", a: "B0856PHNLX", b: "https://www.bol.com/nl/nl/p/victron-smartshunt-500a-50mv-accumonitor/9300000000270387/" },
    { nl: "Victron Smart BatteryProtect 65 A", en: "Victron Smart BatteryProtect 65 A", a: "B07MXG5XZ4", b: "https://www.bol.com/nl/nl/p/victron-smart-batteryprotect-12-24v-65a/9200000107261305/" },
    { nl: "Victron Lynx Distributor", en: "Victron Lynx Distributor", a: "B0CWYX4WSH", b: "https://www.bol.com/nl/nl/p/victron-lynx-distributor-m10/9300000163685143/" },
    { nl: "Victron Ekrano GX (bedieningsscherm)", en: "Victron Ekrano GX (control screen)", a: "B0C9N42K9Z", b: "https://www.bol.com/nl/nl/p/victron-ekrano-gx/9300000152435137/" },
    { nl: "Victron BlueSolar zonnepaneel 185 W (3 stuks)", en: "Victron BlueSolar 185 W solar panel (3 of them)", url: "https://ab-marineservice.com/en/product/solar-panel-185w-12v-mono-1485x668x30mm-series-4a/", shop: "AB Marine" },
    { nl: "Adapter Type 2 naar Schuko (walstroom via een laadpaal)", en: "Type 2 to Schuko adapter (shore power from an EV charger)", a: "B0CRK6J1L8" }
  ]},
  { nl: "Elektronica", en: "Electronics", items: [
    { nl: "DJI Mini 5 Pro drone (Fly More Combo)", en: "DJI Mini 5 Pro drone (Fly More Combo)", a: "B0F6W94FL4", b: "https://www.bol.com/nl/nl/p/dji-mini-5-pro-fly-more-combo-rc151-remote-controller/9300000267654123/" },
    { nl: "DJI Osmo Action 5 Pro actiecamera", en: "DJI Osmo Action 5 Pro action camera", a: "B0D1YH4B2R", b: "https://www.bol.com/nl/nl/p/dji-osmo-action-5-pro-standard-combo-waterproof-camera-with-1-1-3-sensor-4k-120fps-video-subject-tracking-stabilization-two-oled-touch-screens-action-camera-4k-ideal-for-sports-vlog/9300000304631622/" },
    { nl: "iPhone 17 Pro 256 GB", en: "iPhone 17 Pro 256 GB", a: "B0FQGG53WL", b: "https://www.bol.com/nl/nl/p/apple-iphone-17-pro-256gb-oranje/9300000240171763/" },
    { nl: "Shark PowerDetect draadloze stofzuiger (IP1251EUT)", en: "Shark PowerDetect cordless vacuum (IP1251EUT)", b: "https://www.bol.com/nl/nl/p/shark-powerdetect-draadloze-steelstofzuiger-met-dierenharenborstel-ip1251eut/9300000225439787/", url: "https://www.sharkninja.nl/shark-powerdetect-draadloze-steelstofzuiger-incl.-dierenharenborstel/IP1251EUT.html", shop: "Shark" }
  ]},
  { nl: "Water & douche", en: "Water & shower", items: [
    { nl: "Shurflo Trail King 10 waterpomp", en: "Shurflo Trail King 10 water pump", a: "B00NU5IRSO" },
    { nl: "Fiamma A20 expansievat", en: "Fiamma A20 expansion tank", a: "B0013DVW3C" },
    { nl: "Alb Filter PRO waterfilter", en: "Alb Filter PRO water filter", url: "https://www.obelink.nl/alb-filter-pro-camper-waterfilter-roestvrij-staal-716115.html", shop: "Obelink" },
    { nl: "Pundmann 9 L boiler (12/230 V)", en: "Pundmann 9 L boiler (12/230 V)", url: "https://www.obelink.nl/pundmann-9l-12-230v-200-500w-combi-boiler-633569.html", shop: "Obelink" },
    { nl: "Separett Tiny scheidingstoilet", en: "Separett Tiny separating toilet", url: "https://www.obelink.nl/separett-tiny-scheidingstoilet-met-urineslang-7393553118999.html", shop: "Obelink" },
    { nl: "Thermostatisch mengventiel", en: "Thermostatic mixing valve", a: "B09SHVJZCH" },
    { nl: "Elektrische kogelkraan (afvoer)", en: "Electric ball valve (drain)", a: "B08LGK8KLM" },
    { nl: "Hansgrohe Crometta doucheset", en: "Hansgrohe Crometta shower set", a: "B01MG2VDI8" }
  ]},
  { nl: "Warmte & lucht", en: "Heat & air", items: [
    { nl: "Autoterm Air 4D diesel standkachel", en: "Autoterm Air 4D diesel heater", a: "B0855Z4FYL" },
    { nl: "MaxxFan Deluxe dakventilator", en: "MaxxFan Deluxe roof fan", a: "B002OW5JG2", b: "https://www.bol.com/nl/nl/p/maxxfan-deluxe-transparant/9300000025709708/" },
    { nl: "X-Sense rook- en CO-melder", en: "X-Sense smoke and CO alarm", a: "B0DBHLRTSY", b: "https://www.bol.com/nl/nl/p/x-sense-sc07-w-draadloos-koppelbare-combimelder-rook-en-koolmonoxide-10-jaar-batterij-en-360-sensor-rookmelder-en-koolmonoxidemelder-rook-en-co-melder-koppelbaar/9300000221542119/" }
  ]},
  { nl: "Keuken", en: "Kitchen", items: [
    { nl: "Dometic NRX 80 compressorkoelkast", en: "Dometic NRX 80 compressor fridge", a: "B0DCKPMR6M", b: "https://www.bol.com/nl/nl/p/dometic-nrx0080c-koelkast-compressor-80l-emea/9300000169745423/" },
    { nl: "Spoelbak Ibergrif 55 × 45", en: "Ibergrif sink 55 × 45", a: "B0B6NWNYPD" },
    { nl: "Keukenkraan rvs", en: "Stainless kitchen tap", a: "B08G1MSM5D" },
    { nl: "Ninja Crispi airfryer", en: "Ninja Crispi air fryer", a: "B0F99K7DS9", b: "https://www.bol.com/nl/nl/p/ninja-crispi-4-in-1-glazen-airfryer-3-8-l-en-2-3-l-airfryen-braden-warmhouden-en-opnieuw-krokant-maken-compact-ontwerp-2-verwijderbare-glazen-schalen-en-deksels-1700-w-beige-fn201eusd2/9300000391160130/" }
  ]},
  { nl: "Isolatie", en: "Insulation", items: [
    { nl: "Armaflex 19 mm zelfklevend", en: "Armaflex 19 mm self-adhesive", a: "B095K6BQK4", b: "https://www.bol.com/nl/nl/p/armaflex-19mm-plaat-op-rol-zelfklevend/9200000129136025/" },
    { nl: "Armaflex 9 mm (ribben en deuren)", en: "Armaflex 9 mm (ribs and doors)", a: "B0CV1GBR3F" },
    { nl: "Armaflex tape", en: "Armaflex tape", a: "B019AXM6UY" },
    { nl: "Alubutyl dempingsmatten", en: "Alubutyl sound-deadening mats", a: "B071V29WZM" }
  ]},
  { nl: "Overig", en: "Other", items: [
    { nl: "Fabbri fietsendrager (Crafter/Sprinter)", en: "Fabbri bike carrier (Crafter/Sprinter)", a: "B097LXNQTY" }
  ]}
];

(function () {
  var S = window.SITE || {}, A = S.affiliate || {}, doc = document, root = doc.documentElement;
  var $$ = function (sel) { return Array.prototype.slice.call(doc.querySelectorAll(sel)); };
  var enc = encodeURIComponent;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tag = A.amazonTag ? "tag=" + enc(A.amazonTag) : "";

  function links(p) {
    var out = [];
    if (p.a) out.push({ href: "https://www.amazon.nl/dp/" + p.a + (tag ? "?" + tag : ""), shop: "Amazon" });
    if (p.b) out.push({ href: A.bolSiteId ? "https://partner.bol.com/click/click?p=2&t=url&s=" + enc(A.bolSiteId) + "&f=TXL&url=" + enc(p.b) + "&name=" + enc(p.nl) : p.b, shop: "bol" });
    if (p.url) out.push({ href: p.url, shop: p.shop || "" });
    return out;
  }

  var list = doc.getElementById("spullen-list");
  (window.SPULLEN || []).forEach(function (g) {
    var box = doc.createElement("section");
    box.className = "card gear reveal";
    var html = '<h3><span lang="nl">' + esc(g.nl) + '</span><span lang="en">' + esc(g.en) + '</span></h3><ul>';
    g.items.forEach(function (p) {
      var ls = links(p);
      html += '<li><a class="gear__name" href="' + esc(ls[0].href) + '" target="_blank" rel="sponsored noopener"><span lang="nl">' + esc(p.nl) + '</span><span lang="en">' + esc(p.en) + '</span></a><span class="gear__shops">';
      ls.forEach(function (l) {
        html += '<a class="gear__shop" href="' + esc(l.href) + '" target="_blank" rel="sponsored noopener">' + esc(l.shop) + ' <span aria-hidden="true">↗</span></a>';
      });
      html += '</span></li>';
    });
    html += "</ul>";
    box.innerHTML = html;
    list.appendChild(box);
  });

  /* Taal (zelfde knoppen en geheugen als de homepage) */
  function setLang(lang) {
    root.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) {}
    $$("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.setLang === lang)); });
  }
  $$("[data-set-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.setLang); }); });
  setLang(root.lang === "en" ? "en" : "nl");
  doc.getElementById("year").textContent = new Date().getFullYear();
  $$(".reveal").forEach(function (el) { el.classList.add("in"); });
})();
