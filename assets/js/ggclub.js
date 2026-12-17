// Gains & Growth Club: Scroll-Animationen ohne Bibliothek.
// Ohne JS oder mit „weniger Bewegung“ bleibt die Seite statisch und vollständig sichtbar.
(function () {
  var root = document.querySelector(".fg-gg");
  if (!root) return;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;

  // Handy-Leiste „Auf die Warteliste“: sichtbar, wenn der Hero weg ist und das Formular noch nicht da
  var sticky = root.querySelector(".fg-gg-sticky");
  var hero = root.querySelector(".fg-gg-hero");
  var form = document.getElementById("warteliste");
  if (sticky && hero && form && canObserve) {
    var heroGone = false;
    var formSeen = false;
    var update = function () {
      sticky.classList.toggle("is-visible", heroGone && !formSeen);
    };
    sticky.hidden = false;
    new IntersectionObserver(function (entries) {
      heroGone = !entries[0].isIntersecting;
      update();
    }).observe(hero);
    new IntersectionObserver(function (entries) {
      formSeen = entries[0].isIntersecting;
      update();
    }).observe(form);
  }

  if (still || !canObserve) return;
  root.classList.add("is-animated");

  // Einmalig einblenden, sobald ein Element ins Bild kommt
  var once = function (el, cb, margin) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        cb(e.target);
      });
    }, { rootMargin: margin || "0px 0px -12% 0px" });
    io.observe(el);
  };

  root.querySelectorAll("[data-reveal]").forEach(function (el) {
    once(el, function (t) {
      t.classList.add("is-in");
    });
  });

  // Ziffern der Phasen zählen hoch
  root.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    el.textContent = "0";
    once(el, function () {
      var n = 0;
      var tick = function () {
        el.textContent = String(n);
        if (n++ < target) setTimeout(tick, 380 / target);
      };
      setTimeout(tick, 120);
    });
  });

  // Chaos wird Ordnung: Trend-Chips fliegen verstreut herein und sortieren sich mit der Pointe
  var chaos = root.querySelector("[data-chaos]");
  var punch = root.querySelector("[data-punch]");
  if (chaos && punch) {
    chaos.querySelectorAll("li").forEach(function (chip, i) {
      var side = i % 2 ? 1 : -1;
      chip.style.setProperty("--dx", side * (60 + Math.random() * 140) + "px");
      chip.style.setProperty("--dy", (Math.random() * 120 - 70) + "px");
      chip.style.setProperty("--r", side * (8 + Math.random() * 14) + "deg");
    });
    once(chaos, function () {
      chaos.classList.add("is-in");
    });
    once(punch, function () {
      chaos.classList.add("is-in", "is-sorted");
      punch.classList.add("is-in");
    }, "0px 0px -30% 0px");
  }
})();
