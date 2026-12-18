/* Profinance Conciergerie · Mèze — script commun */

// À MODIFIER ICI UNE SEULE FOIS : votre lien Calendly (le lien de la carte « Appel découverte conciergerie Mèze »).
var CALENDLY_URL = "https://calendly.com/conciergeriemeze/30min";
var WHATSAPP_NUMBER = "33668701440";
var CONTACT_EMAIL = "contact@conciergerie-meze.fr";

document.addEventListener("DOMContentLoaded", function () {
  // Liens Calendly et WhatsApp
  document.querySelectorAll("[data-calendly]").forEach(function (a) {
    a.href = CALENDLY_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll("[data-whatsapp]").forEach(function (a) {
    a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Bonjour, je souhaite des informations sur votre conciergerie à Mèze.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Estimateur d'honoraires (page Tarifs)
  var range = document.getElementById("revenus");
  var TAUX = 20; // honoraires TTC en %, identiques pour toutes les formules
  if (range) {
    var out = document.getElementById("revenus-valeur");
    var fees = document.getElementById("honoraires");
    var net = document.getElementById("net");
    var fmt = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
    var update = function () {
      var revenue = Number(range.value);
      var pct = TAUX;
      var fee = revenue * pct / 100;
      out.textContent = fmt.format(revenue) + " €";
      fees.textContent = fmt.format(Math.round(fee)) + " € TTC / mois";
      net.textContent = fmt.format(Math.round(revenue - fee)) + " €";
    };
    range.addEventListener("input", update);
    update();
  }

  // Formulaire : ouvre le message dans la messagerie du visiteur
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body =
        "Nom : " + d.get("nom") + "\n" +
        "Téléphone ou e-mail : " + d.get("contact") + "\n" +
        "Formule et secteur : " + d.get("formule") + "\n\n" +
        "Mon logement :\n" + d.get("logement");
      window.location.href =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent("Demande d'estimation conciergerie") +
        "&body=" + encodeURIComponent(body);
    });
  }
});

// Découvrir Mèze : un clic (ou un appui sur téléphone) sur une carte photo affiche ou masque sa description
document.querySelectorAll('.service.spot.has-photo').forEach(function (card) {
  card.addEventListener('click', function () { card.classList.toggle('open'); });
});
