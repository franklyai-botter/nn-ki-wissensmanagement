/* NeuralNautic — KI-Wissensmanagement
   Kein Framework, keine Abhängigkeiten. Vier Aufgaben:
   Header-Zustand + Fortschritt, Scrollspy, Reveal/Balken, Notizen + Burger. */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Erst ab hier darf CSS Inhalte für die Reveal-Animation ausblenden.
  // Ohne JS bleibt alles sichtbar — eine unsichtbare Seite ist schlimmer als keine Animation.
  document.documentElement.classList.add("js");

  /* ---- Header: Scroll-Zustand + Fortschrittsbalken --------------------- */

  var hdr = document.getElementById("hdr");
  var progress = document.getElementById("progress");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    hdr.classList.toggle("is-scrolled", y > 40);

    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(y / max, 1) * 100 : 0) + "%";

    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---- Scrollspy ------------------------------------------------------- */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll("#nav a[href^='#']")
  );
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });

      // Der erste sichtbare Abschnitt in Dokumentreihenfolge gewinnt.
      var activeId = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { activeId = sections[i].id; break; }
      }
      navLinks.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + activeId);
      });
    }, { rootMargin: "-72px 0px -55% 0px", threshold: 0 });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- Reveal + Balkenhöhen ------------------------------------------- */

  function fillBars(root) {
    root.querySelectorAll(".bar i[data-h]").forEach(function (bar) {
      bar.style.height = bar.getAttribute("data-h") + "%";
    });
  }

  var reveals = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
    fillBars(document);
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        fillBars(e.target);
        obs.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    reveals.forEach(function (el) { io.observe(el); });

    // Balken außerhalb eines .reveal-Containers trotzdem füllen.
    document.querySelectorAll(".bar i[data-h]").forEach(function (bar) {
      if (!bar.closest(".reveal")) bar.style.height = bar.getAttribute("data-h") + "%";
    });

    // Notbremse: Feuert der Observer nach 1,5 s gar nicht, wird die Animation
    // komplett verworfen. Lieber ohne Effekt als eine leere Seite.
    window.setTimeout(function () {
      if (document.querySelector(".reveal.is-in")) return;
      reveals.forEach(function (el) { el.classList.add("is-in"); });
      fillBars(document);
    }, 1500);
  }

  /* ---- Sprechernotizen ------------------------------------------------- */

  var KEY = "nn-kwm-notes";
  var notesBtn = document.getElementById("notesBtn");
  var drawerNotes = document.getElementById("drawerNotes");

  function setNotes(on) {
    document.body.classList.toggle("notes-on", on);
    notesBtn.setAttribute("aria-pressed", on ? "true" : "false");
    notesBtn.textContent = on ? "Notizen aus" : "Sprechernotizen";
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) { /* Inkognito */ }
  }

  var stored = "0";
  try { stored = localStorage.getItem(KEY) || "0"; } catch (e) { /* Inkognito */ }
  setNotes(stored === "1");

  notesBtn.addEventListener("click", function () {
    setNotes(!document.body.classList.contains("notes-on"));
  });

  drawerNotes.addEventListener("click", function (e) {
    e.preventDefault();
    setNotes(!document.body.classList.contains("notes-on"));
    closeDrawer();
  });

  /* ---- Burger / Drawer ------------------------------------------------- */

  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");

  function closeDrawer() {
    drawer.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Menü öffnen");
    document.body.style.overflow = "";
  }

  burger.addEventListener("click", function () {
    var open = !drawer.classList.contains("is-open");
    drawer.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    document.body.style.overflow = open ? "hidden" : "";
  });

  drawer.querySelectorAll("a").forEach(function (a) {
    if (a.id !== "drawerNotes") a.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });
})();
