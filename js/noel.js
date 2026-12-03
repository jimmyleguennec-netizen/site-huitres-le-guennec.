/* Décoration de Noël — s'affiche du 1er décembre 2026 au 1er janvier 2027 inclus.
   Pour la retirer : supprimer ce fichier, css/noel.css et leurs deux lignes dans les pages. */
(function () {
  var now = new Date();
  if (now < new Date(2026, 11, 1) || now >= new Date(2027, 0, 2)) return;
  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  var hero = document.getElementById("accueil");
  var texte = hero && hero.querySelector(".hero-text-block");
  if (texte) {
    hero.classList.add("noel-hero");
    var titre = el("img", "noel-voeux");
    titre.src = "/img/joyeuses-fetes.webp?v=4";
    titre.alt = "Joyeuses Fêtes";
    texte.insertBefore(titre, texte.querySelector("h1"));
    el("div", "noel-paysage", hero).setAttribute("aria-hidden", "true");
  }
  if (texte) {
    var lien = el("a", "btn btn-primary noel-lien", texte.querySelector(".hero-ctas"));
    lien.href = "/fetes";
    lien.textContent = "Nos dates des fêtes";
  }
  var header = document.getElementById("site-header");
  if (header) {
    var g = el("div", "noel-guirlande", header);
    g.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 40; i++) el("i", "", g).style.animationDelay = (i % 3) * 0.8 + "s";
  }
  var snow = el("div", "noel-neige", document.body);
  snow.setAttribute("aria-hidden", "true");
  for (var j = 0; j < 24; j++) {
    var f = el("i", "", snow), s = 3 + Math.random() * 4;
    f.style.left = Math.random() * 100 + "%";
    f.style.width = f.style.height = s + "px";
    f.style.animationDuration = 9 + Math.random() * 10 + "s";
    f.style.animationDelay = -Math.random() * 19 + "s";
  }
  var b = el("aside", "noel-bandeau", document.body);
  b.setAttribute("aria-label", "Commandes pour les fêtes");
  b.innerHTML = '<p><strong>✦ Fêtes de fin d’année ✦</strong>Pensez à commander vos huîtres</p>' +
    '<a href="/fetes">Nos dates</a><button type="button" aria-label="Fermer">×</button>';
  function montrer() { b.classList.toggle("visible", window.scrollY > 300); }
  window.addEventListener("scroll", montrer, { passive: true });
  montrer();
  b.querySelector("button").addEventListener("click", function () { b.remove(); });
})();
