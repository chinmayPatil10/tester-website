/* Tester website — progressive enhancement only.
   The page is fully usable with JS disabled; this adds polish. */
(function () {
  "use strict";

  /* ---- Mobile nav toggle (accessible: aria-expanded + Esc to close) ---- */
  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("navToggle");

  function setNav(open) {
    if (!header || !toggle) return;
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(!header.classList.contains("nav-open"));
    });
    // Close after choosing a destination.
    document.querySelectorAll("#navLinks a, .nav-cta a").forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  /* ---- Header border appears once the page scrolls ---- */
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Copy install command to clipboard ---- */
  var copyBtn = document.getElementById("copyCmd");
  if (copyBtn && navigator.clipboard) {
    var label = copyBtn.querySelector(".code-text");
    var original = label ? label.textContent : "";
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText(copyBtn.dataset.cmd || original).then(function () {
        if (!label) return;
        label.textContent = "Copied ✓";
        setTimeout(function () { label.textContent = original; }, 1600);
      });
    });
  }

  /* ---- Footer year ---- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---- Reveal on scroll (skipped when the user prefers reduced motion) ----
     Content is visible by default; .reveal (opacity:0) is only added here when
     animation is appropriate. A safety net guarantees nothing stays hidden if
     the observer never fires (e.g. background tab, JS edge cases). */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".card, .section-head, .terminal, .list-box");
  if (!reduce && "IntersectionObserver" in window) {
    targets.forEach(function (el) { el.classList.add("reveal"); });

    var show = function (el) { el.classList.add("is-visible"); };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) { io.observe(el); });

    // Safety net: never leave content hidden.
    window.setTimeout(function () { targets.forEach(show); }, 2500);
  }
})();
