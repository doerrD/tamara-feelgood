// Seitenweites Verhalten im CI 2026 – ohne Bibliotheken.
(function () {
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Stimmen-Karussell: eine Stimme sichtbar, Pfeile, Segment-Pager, Wischen, Pfeiltasten
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll(".fg-quote"));
    if (slides.length < 2) return;
    var prev = root.querySelector(".fg-carousel-prev");
    var next = root.querySelector(".fg-carousel-next");
    var dotsBox = root.querySelector(".fg-carousel-dots");
    var current = 0;

    var dots = slides.map(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "fg-carousel-dot";
      b.setAttribute("aria-label", "Stimme " + (i + 1) + " von " + slides.length);
      b.addEventListener("click", function () {
        show(i);
      });
      dotsBox.appendChild(b);
      return b;
    });

    function show(i) {
      current = (i + slides.length) % slides.length; // am Ende zurück zum Anfang
      slides.forEach(function (s, n) {
        s.hidden = n !== current;
      });
      dots.forEach(function (d, n) {
        d.classList.toggle("is-active", n === current);
        if (n === current) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
    }

    prev.addEventListener("click", function () {
      show(current - 1);
    });
    next.addEventListener("click", function () {
      show(current + 1);
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });

    // Wischen auf Touch-Geräten
    var startX = null;
    var startY = null;
    root.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });

    root.classList.add("is-ready");
    prev.hidden = next.hidden = dotsBox.hidden = false;
    show(0);
  });

  // „Nach oben“-Knopf: erscheint nach einem Bildschirm Scrollen
  var top = document.querySelector(".fg-totop");
  if (top) {
    var onScroll = function () {
      top.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    top.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
      var skip = document.querySelector(".fg-header a");
      if (skip) skip.focus({ preventScroll: true });
    });
  }

  // Abschluss-Skala: füllt sich einmal, wenn sie ins Bild kommt
  var mini = document.querySelector(".fg-scale--mini");
  if (mini && !still && "IntersectionObserver" in window) {
    mini.classList.add("is-armed");
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        mini.classList.add("is-in");
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(mini);
  }

  // Formulare: Button zeigt, dass gesendet wird.
  // Mit data-ajax-form (Kontakt) wird per fetch an Netlify gesendet und die Meldung darunter gezeigt;
  // ohne JS greift die normale Weiterleitung auf /danke/.
  document.querySelectorAll(".fg-form").forEach(function (form) {
    var btn = form.querySelector(".fg-button");
    if (!btn) return;
    var label = btn.textContent;
    var card = form.parentElement;
    var success = card.querySelector("[data-form-success]");
    var error = card.querySelector("[data-form-error]");

    function sending(on) {
      btn.classList.toggle("is-sending", on);
      btn.textContent = on ? "Wird gesendet" : label;
      if (on) btn.setAttribute("aria-disabled", "true");
      else btn.removeAttribute("aria-disabled");
    }

    form.addEventListener("submit", function (e) {
      // Läuft schon eine Anfrage, keinen zweiten Versand auslösen
      if (btn.classList.contains("is-sending")) {
        e.preventDefault();
        return;
      }
      if (!form.hasAttribute("data-ajax-form")) {
        sending(true);
        return;
      }
      e.preventDefault();
      var data = new FormData(form);
      if (data.get("goodinput")) return; // Honeypot ausgefüllt: Bot, still verwerfen
      data.delete("goodinput");
      if (!data.get("form-name")) data.set("form-name", form.getAttribute("name"));
      if (success) success.hidden = true;
      if (error) error.hidden = true;
      sending(true);
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString()
      })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          form.reset();
          if (success) success.hidden = false;
        })
        .catch(function () {
          if (error) error.hidden = false;
        })
        .then(function () {
          sending(false);
        });
    });

    window.addEventListener("pageshow", function () {
      sending(false);
    });

    // Vorauswahl über den Hash, z. B. /kontakt/#TRESession
    if (form.hasAttribute("data-ajax-form") && location.hash) {
      var pre = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (pre && form.contains(pre) && pre.type === "checkbox") pre.checked = true;
    }
  });
})();
