/* ============================================================
   SPULLEN — alles wat ik in de bus gebruik.
   Alleen echte productpagina's, geen zoekresultaten.
   Product toevoegen: kopieer een regel binnen een groep.
     a:   Amazon-productcode (ASIN, staat in de link na /dp/)
     b:   volledige bol-productlink (https://www.bol.com/nl/nl/p/...)
     url: andere winkel + shop: naam. Obelink-links worden vervangen door
          TradeTracker-links zodra Obelink haar goedkeurt.
   Je Amazon- en bol-code vul je één keer in, in config.js.
   Gecontroleerd op 5 dec 2026: elke link opent een product dat te koop is.
   ============================================================ */
window.SPULLEN = [
  { nl: "Stroom", en: "Power", items: [
    { nl: "Victron Lithium NG 12,8 V 200 Ah", en: "Victron Lithium NG 12.8 V 200 Ah", b: "https://www.bol.com/nl/nl/p/victron-lifepo4-accu-12-8v-200ah-ng-bat512120620/9300000225009049/" },
    { nl: "Victron MultiPlus-II 12/3000 (omvormer + lader)", en: "Victron MultiPlus-II 12/3000 (inverter + charger)", a: "B098F6SDR5" },
    { nl: "Victron SmartSolar MPPT 100/50", en: "Victron SmartSolar MPPT 100/50", a: "B073ZJ43L1" },
    { nl: "Victron Orion XS 12/12-50 (laden tijdens het rijden)", en: "Victron Orion XS 12/12-50 (charging while driving)", a: "B0CWYWQGBF" },
    { nl: "Victron SmartShunt 500 A (accumonitor)", en: "Victron SmartShunt 500 A (battery monitor)", a: "B0856PHNLX" },
    { nl: "Victron Smart BatteryProtect 65 A", en: "Victron Smart BatteryProtect 65 A", a: "B07MXG5XZ4" },
    { nl: "Victron Lynx Distributor", en: "Victron Lynx Distributor", a: "B0CWYX4WSH" },
    { nl: "Victron Ekrano GX (bedieningsscherm)", en: "Victron Ekrano GX (control screen)", a: "B0C9N42K9Z" },
    { nl: "Victron BlueSolar zonnepaneel 175 W", en: "Victron BlueSolar 175 W solar panel", a: "B081YV8ND2" },
    { nl: "Dakdoorvoer voor zonnepanelen", en: "Roof cable entry for solar panels", a: "B01AT6G08A" },
    { nl: "Hoofdschakelaar accu", en: "Battery main switch", a: "B0DQ84XXCJ" },
    { nl: "Zekeringblok 12 V (12 groepen)", en: "12 V fuse block (12 ways)", a: "B07GYMM22H" },
    { nl: "Adapter Type 2 naar Schuko (walstroom via een laadpaal)", en: "Type 2 to Schuko adapter (shore power from an EV charger)", a: "B0CRK6J1L8" }
  ]},
  { nl: "Isolatie", en: "Insulation", items: [
    { nl: "Armaflex 19 mm zelfklevend", en: "Armaflex 19 mm self-adhesive", a: "B095K6BQK4" },
    { nl: "Armaflex 9 mm (ribben en deuren)", en: "Armaflex 9 mm (ribs and doors)", a: "B0CV1GBR3F" },
    { nl: "Armaflex tape", en: "Armaflex tape", a: "B019AXM6UY" },
    { nl: "Alubutyl dempingsmatten", en: "Alubutyl sound-deadening mats", a: "B071V29WZM" }
  ]},
  { nl: "Water & douche", en: "Water & shower", items: [
    { nl: "Shurflo Trail King 10 waterpomp", en: "Shurflo Trail King 10 water pump", a: "B00NU5IRSO" },
    { nl: "Fiamma A20 expansievat", en: "Fiamma A20 expansion tank", a: "B0013DVW3C" },
    { nl: "Alb Filter PRO waterfilter", en: "Alb Filter PRO water filter", url: "https://www.obelink.nl/alb-filter-pro-camper-waterfilter-roestvrij-staal-716115.html", shop: "Obelink" },
    { nl: "Pundmann 9 L boiler (12/230 V)", en: "Pundmann 9 L boiler (12/230 V)", url: "https://www.obelink.nl/pundmann-9l-12-230v-200-500w-combi-boiler-633569.html", shop: "Obelink" },
    { nl: "Separett Tiny scheidingstoilet", en: "Separett Tiny separating toilet", url: "https://www.obelink.nl/separett-tiny-scheidingstoilet-met-urineslang-7393553118999.html", shop: "Obelink" },
    { nl: "Thermostatisch mengventiel", en: "Thermostatic mixing valve", a: "B09SHVJZCH" },
    { nl: "Watervulpunt met slot", en: "Lockable water filler", a: "B0937JL6F9" },
    { nl: "Elektrische kogelkraan (afvoer)", en: "Electric ball valve (drain)", a: "B08LGK8KLM" },
    { nl: "Hansgrohe Crometta doucheset", en: "Hansgrohe Crometta shower set", a: "B01MG2VDI8" },
    { nl: "Douche-rolgordijn 60 × 240 cm", en: "Shower roller blind 60 × 240 cm", a: "B08TPT6Y7H" }
  ]},
  { nl: "Warmte & lucht", en: "Heat & air", items: [
    { nl: "Autoterm Air 4D diesel standkachel", en: "Autoterm Air 4D diesel heater", a: "B0855Z4FYL" },
    { nl: "MaxxFan Deluxe dakventilator", en: "MaxxFan Deluxe roof fan", a: "B002OW5JG2" },
    { nl: "X-Sense rook- en CO-melder", en: "X-Sense smoke and CO alarm", a: "B0DBHLRTSY" }
  ]},
  { nl: "Keuken", en: "Kitchen", items: [
    { nl: "Dometic NRX 80 compressorkoelkast", en: "Dometic NRX 80 compressor fridge", a: "B0DCKPMR6M" },
    { nl: "Spoelbak Ibergrif 55 × 45", en: "Ibergrif sink 55 × 45", a: "B0B6NWNYPD" },
    { nl: "Keukenkraan rvs", en: "Stainless kitchen tap", a: "B08G1MSM5D" },
    { nl: "Ninja Crispi airfryer", en: "Ninja Crispi air fryer", a: "B0F99K7DS9" }
  ]},
  { nl: "Buiten & onderweg", en: "Outside & on the road", items: [
    { nl: "Fabbri fietsendrager (Crafter/Sprinter)", en: "Fabbri bike carrier (Crafter/Sprinter)", a: "B097LXNQTY" }
  ]},
  { nl: "Gereedschap & klussen", en: "Tools & build", items: [
    { nl: "Bessey lijmklemmen (2× EZM, 2× EZL)", en: "Bessey clamps (2× EZM, 2× EZL)", a: "B085QM2Z6S" },
    { nl: "Pocket-hole mal", en: "Pocket-hole jig", a: "B07R8BWF15" },
    { nl: "Zinkspray", en: "Zinc spray", a: "B08CNJB1C2" }
  ]}
];

(function () {
  var S = window.SITE || {}, A = S.affiliate || {}, doc = document, root = doc.documentElement;
  var $$ = function (sel) { return Array.prototype.slice.call(doc.querySelectorAll(sel)); };
  var enc = encodeURIComponent;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tag = A.amazonTag ? "tag=" + enc(A.amazonTag) : "";

  function link(p) {
    if (p.a) return { href: "https://www.amazon.nl/dp/" + p.a + (tag ? "?" + tag : ""), shop: "Amazon" };
    if (p.b) {
      var u = p.b;
      if (A.bolSiteId) u = "https://partner.bol.com/click/click?p=2&t=url&s=" + enc(A.bolSiteId) + "&f=TXL&url=" + enc(p.b) + "&name=" + enc(p.nl);
      return { href: u, shop: "bol" };
    }
    return { href: p.url, shop: p.shop || "" };
  }

  var list = doc.getElementById("spullen-list");
  (window.SPULLEN || []).forEach(function (g) {
    var box = doc.createElement("section");
    box.className = "card gear reveal";
    var html = '<h3><span lang="nl">' + esc(g.nl) + '</span><span lang="en">' + esc(g.en) + '</span></h3><ul>';
    g.items.forEach(function (p) {
      var l = link(p);
      html += '<li><a href="' + esc(l.href) + '" target="_blank" rel="sponsored noopener">' +
        '<span class="gear__name"><span lang="nl">' + esc(p.nl) + '</span><span lang="en">' + esc(p.en) + '</span></span>' +
        '<span class="gear__shop">' + esc(l.shop) + ' <span aria-hidden="true">↗</span></span></a></li>';
    });
    box.innerHTML = html + "</ul>";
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
