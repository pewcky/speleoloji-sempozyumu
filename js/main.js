/* ==========================================================================
   10. Ulusal Speleoloji Sempozyumu: küçük etkileşimler
   İçerik verisi burada tutulmaz; yalnızca davranış.
   ========================================================================== */

(function () {
  "use strict";

  /* Henüz oluşturulmamış sayfalar.
     Bir sayfa hazır olduğunda dosya adını bu listeden silin; bağlantı normal çalışır.
     (#bölüm bağlantıları için liste gerekmez: hedef bölüm sayfada yoksa otomatik algılanır.) */
  var YAPIM_ASAMASINDA = [];

  var MESAJ_YAPIM = "Bu bölüm yapım aşamasında.";

  var ust = document.getElementById("ust");
  var menu = document.getElementById("menu");
  var dugme = document.getElementById("menu-dugme");
  var bildirim = document.getElementById("bildirim");
  var mobilSorgu = window.matchMedia("(min-width: 1080px)");


  /* ---- Mobil menü ------------------------------------------------------ */

  function menuAc(ac) {
    if (!menu || !dugme) return;
    menu.classList.toggle("acik", ac);
    dugme.setAttribute("aria-expanded", String(ac));
    dugme.querySelector(".menu-dugme__yazi").textContent = ac ? "Kapat" : "Menü";
    document.body.classList.toggle("menu-acik", ac);
  }

  if (dugme && menu) {
    dugme.addEventListener("click", function () {
      menuAc(dugme.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && dugme.getAttribute("aria-expanded") === "true") {
        menuAc(false);
        dugme.focus();
      }
    });

    /* Masaüstü genişliğine geçilirse açık menüyü sıfırla */
    mobilSorgu.addEventListener("change", function (e) {
      if (e.matches) menuAc(false);
    });
  }


  /* ---- Üst çubuk: kaydırınca zemin ------------------------------------- */

  function kaydirmaDurumu() {
    if (!ust) return;
    ust.classList.toggle("kaydi", window.scrollY > 24);
  }
  kaydirmaDurumu();
  window.addEventListener("scroll", kaydirmaDurumu, { passive: true });


  /* ---- Hazır olmayan bağlantılar --------------------------------------- */

  var bildirimZamani;

  function bildir(metin) {
    if (!bildirim) return;
    bildirim.textContent = metin;
    bildirim.classList.add("gorunur");
    window.clearTimeout(bildirimZamani);
    bildirimZamani = window.setTimeout(function () {
      bildirim.classList.remove("gorunur");
    }, 3600);
  }

  function hedefHazirMi(href) {
    if (!href) return true;

    /* sayfa içi bölüm: hedef var mı? */
    if (href.charAt(0) === "#") {
      return href.length === 1 || document.getElementById(href.slice(1)) !== null;
    }

    /* site içi sayfa: listede mi? */
    var dosya = href.split("#")[0].split("?")[0];
    return YAPIM_ASAMASINDA.indexOf(dosya) === -1;
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest("a[href]") : null;
    if (!link) return;

    var href = link.getAttribute("href");

    /* dış bağlantılar etkilenmez */
    if (/^(https?:|mailto:|tel:)/i.test(href)) return;

    if (hedefHazirMi(href)) {
      /* menü içindeki gerçek bir bağlantıya tıklandıysa menüyü kapat */
      if (menu && menu.contains(link) && !mobilSorgu.matches) menuAc(false);
      return;
    }

    e.preventDefault();
    if (menu && menu.contains(link) && !mobilSorgu.matches) menuAc(false);
    bildir(MESAJ_YAPIM);
  });

  var afisAcanlar = document.querySelectorAll("[data-afis-ac]");
  var afisKaynakOgesi = document.querySelector("[data-afis-src]");
  var afisPencere = null;

  function afisPenceresiKur(kaynak, aciklama) {
    var pencere = document.createElement("dialog");
    pencere.className = "afis-pencere";
    pencere.setAttribute("aria-label", "Sempozyum afişi");

    var kapat = document.createElement("button");
    kapat.type = "button";
    kapat.className = "afis-pencere__kapat";
    kapat.textContent = "Kapat";

    var resim = document.createElement("img");
    resim.className = "afis-pencere__gorsel";
    resim.src = kaynak;
    resim.alt = aciklama;

    var ipucu = document.createElement("p");
    ipucu.className = "afis-pencere__ipucu";
    ipucu.textContent = "Yakınlaştırmak veya uzaklaştırmak için afişe tıklayın.";

    pencere.appendChild(kapat);
    pencere.appendChild(resim);
    pencere.appendChild(ipucu);

    kapat.addEventListener("click", function () {
      pencere.close();
    });
    resim.addEventListener("click", function () {
      pencere.classList.toggle("yakin");
    });
    pencere.addEventListener("click", function (e) {
      if (e.target === pencere) pencere.close();
    });
    pencere.addEventListener("close", function () {
      pencere.classList.remove("yakin");
      document.body.classList.remove("afis-acik");
    });

    document.body.appendChild(pencere);
    return pencere;
  }

  if (afisKaynakOgesi && afisAcanlar.length) {
    Array.prototype.forEach.call(afisAcanlar, function (buton) {
      buton.addEventListener("click", function () {
        var kaynak = afisKaynakOgesi.getAttribute("data-afis-src");
        var aciklama = afisKaynakOgesi.getAttribute("data-afis-alt") || "";

        if (typeof HTMLDialogElement !== "function") {
          window.open(kaynak, "_blank", "noopener");
          return;
        }
        if (!afisPencere) afisPencere = afisPenceresiKur(kaynak, aciklama);
        document.body.classList.add("afis-acik");
        afisPencere.showModal();
      });
    });
  }
})();
