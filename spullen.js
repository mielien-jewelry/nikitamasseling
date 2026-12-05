/* ============================================================
   SPULLEN — alles wat we in de bus gebruikten.
   Product toevoegen: kopieer een regel binnen een groep.
     a:   Amazon-productcode (ASIN, staat in de link na /dp/)
     as:  zoekwoorden op Amazon.nl (als er geen vaste productcode is)
     b:   zoekwoorden op bol
     url: andere winkel (plak hier de affiliate-link van het netwerk)
   Je Amazon- en bol-code vul je één keer in, in config.js.
   ============================================================ */
window.SPULLEN = [
  { nl: "Stroom", en: "Power", items: [
    { nl: "Victron lithium-accu 12,8 V 200 Ah", en: "Victron lithium battery 12.8 V 200 Ah", as: "Victron Lithium 12,8V 200Ah NG" },
    { nl: "Victron MultiPlus-II 12/3000 (omvormer + lader)", en: "Victron MultiPlus-II 12/3000 (inverter + charger)", as: "Victron MultiPlus-II 12/3000/120-32" },
    { nl: "Victron SmartSolar MPPT 100/50", en: "Victron SmartSolar MPPT 100/50", a: "B073ZJ43L1" },
    { nl: "Victron Orion XS 12/12-50 (laden tijdens het rijden)", en: "Victron Orion XS 12/12-50 (charging while driving)", a: "B0CWYWQGBF" },
    { nl: "Victron SmartShunt 500 A (accumonitor)", en: "Victron SmartShunt 500 A (battery monitor)", as: "Victron SmartShunt 500A" },
    { nl: "Victron Lynx Distributor", en: "Victron Lynx Distributor", as: "Victron Lynx Distributor M10" },
    { nl: "Victron Ekrano GX (bedieningsscherm)", en: "Victron Ekrano GX (control screen)", as: "Victron Ekrano GX" },
    { nl: "Victron BlueSolar zonnepanelen (3 stuks)", en: "Victron BlueSolar solar panels (3 of them)", as: "Victron BlueSolar 175W mono" },
    { nl: "Dakdoorvoer voor zonnepanelen", en: "Roof cable entry for solar panels", a: "B01AT6G08A" },
    { nl: "Hoofdschakelaar accu", en: "Battery main switch", a: "B0DQ84XXCJ" },
    { nl: "Zekeringblok 12 V", en: "12 V fuse block", a: "B001P6FTHC" }
  ]},
  { nl: "Isolatie", en: "Insulation", items: [
    { nl: "Armaflex 19 mm zelfklevend", en: "Armaflex 19 mm self-adhesive", a: "B095K6BQK4" },
    { nl: "Armaflex 9 mm (ribben en deuren)", en: "Armaflex 9 mm (ribs and doors)", a: "B0CV1GBR3F" },
    { nl: "Armaflex tape", en: "Armaflex tape", a: "B019AXM6UY" },
    { nl: "Alubutyl dempingsmatten", en: "Alubutyl sound-deadening mats", a: "B071V29WZM" }
  ]},
  { nl: "Water & douche", en: "Water & shower", items: [
    { nl: "Shurflo Trail King waterpomp", en: "Shurflo Trail King water pump", as: "Shurflo Trail King 10,6 liter" },
    { nl: "Pundmann Therm boiler 9 L", en: "Pundmann Therm 9 L boiler", as: "Pundmann Therm boiler 9L" },
    { nl: "Thermostatisch mengventiel", en: "Thermostatic mixing valve", a: "B09SHVJZCH" },
    { nl: "Watervulpunt met slot", en: "Lockable water filler", a: "B0937JL6F9" },
    { nl: "Tankverwarming 12 V", en: "12 V tank heating pads", a: "B0FQ4X91YS" },
    { nl: "Grijswatertank 84 L", en: "84 L grey water tank", a: "B0183IXFXY" },
    { nl: "Elektrische kogelkraan (afvoer)", en: "Electric ball valve (drain)", a: "B08LGK8KLM" },
    { nl: "Hansgrohe Crometta doucheset", en: "Hansgrohe Crometta shower set", as: "Hansgrohe Crometta doucheset stang" },
    { nl: "Douche-rolgordijn", en: "Shower roller blind", a: "B08TX522KJ" },
    { nl: "Separett Tiny scheidingstoilet", en: "Separett Tiny separating toilet", b: "Separett Tiny" }
  ]},
  { nl: "Warmte & veiligheid", en: "Heat & safety", items: [
    { nl: "Autoterm Air 4D diesel standkachel", en: "Autoterm Air 4D diesel heater", as: "Autoterm Air 4D" },
    { nl: "X-Sense CO-melder", en: "X-Sense CO alarm", as: "X-Sense CO melder" }
  ]},
  { nl: "Keuken", en: "Kitchen", items: [
    { nl: "Dometic NRX 80 compressorkoelkast", en: "Dometic NRX 80 compressor fridge", as: "Dometic NRX 80" },
    { nl: "Steba inbouw-inductieplaat", en: "Steba built-in induction hob", a: "B005JD60V6" },
    { nl: "Spoelbak Ibergrif 55 × 45", en: "Ibergrif sink 55 × 45", a: "B0B6NWNYPD" },
    { nl: "Keukenkraan rvs", en: "Stainless kitchen tap", a: "B08G1MSM5D" },
    { nl: "Ninja Crispi airfryer", en: "Ninja Crispi air fryer", as: "Ninja Crispi airfryer" }
  ]},
  { nl: "Buiten & onderweg", en: "Outside & on the road", items: [
    { nl: "Fabbri fietsendrager (Crafter/Sprinter)", en: "Fabbri bike carrier (Crafter/Sprinter)", a: "B097LXNQTY" },
    { nl: "Jumpstarter powerpack", en: "Jump starter power pack", as: "jumpstarter powerbank auto 12V" }
  ]},
  { nl: "Gereedschap & klussen", en: "Tools & build", items: [
    { nl: "Makita geleiderail 1,5 m", en: "Makita guide rail 1.5 m", as: "Makita geleiderail 1500mm" },
    { nl: "Bessey lijmklemmen", en: "Bessey clamps", as: "Bessey EZM EZL set" },
    { nl: "Pocket-hole mal", en: "Pocket-hole jig", a: "B07R8BWF15" },
    { nl: "Sikaflex 552 (kit voor ramen en dak)", en: "Sikaflex 552 (sealant for windows and roof)", as: "Sikaflex 552" },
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
    if (p.as) return { href: "https://www.amazon.nl/s?k=" + enc(p.as) + (tag ? "&" + tag : ""), shop: "Amazon" };
    if (p.b) {
      var u = "https://www.bol.com/nl/nl/s/?searchtext=" + enc(p.b);
      if (A.bolSiteId) u = "https://partner.bol.com/click/click?p=2&t=url&s=" + enc(A.bolSiteId) + "&f=TXL&url=" + enc(u) + "&name=" + enc(p.nl);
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
