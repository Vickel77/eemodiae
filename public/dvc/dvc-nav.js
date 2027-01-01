/* DVC landing: year cards, month cards, go-back and today's link.
   Loaded after dvc-reader.js, which owns the list of years. */
(function () {
  function el(id) {
    return document.getElementById(id);
  }

  var MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  function onLanding() {
    var root = el("dvc-root");
    return !!root && root.getAttribute("data-view") === "landing";
  }

  // year = null shows the year cards
  function show(year) {
    var yearsView = el("years-view");
    if (!yearsView) return;
    yearsView.classList.toggle("active", !year);
    window.__dvcYears.forEach(function (y) {
      var view = el("months-" + y);
      if (view) view.classList.toggle("active", y === year);
    });
    var goBack = el("goBack");
    var heroActions = el("heroActions");
    if (goBack) goBack.hidden = !year;
    if (heroActions) heroActions.classList.toggle("with-back", !!year);
  }

  function go(year) {
    show(year);
    try {
      history.pushState(null, "", "/dvc" + (year ? "#" + year : ""));
    } catch (e) {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyHash() {
    if (!onLanding()) return;
    var year = Number(location.hash.slice(1));
    show(window.__dvcYears.indexOf(year) > -1 ? year : null);
  }

  // Months that have not begun say when they open
  function markLocked() {
    document.querySelectorAll("#dvc-root a.m-card").forEach(function (card) {
      var q = window.__dvcParseHref(card.getAttribute("href"));
      if (!q || window.__dvcMonthState(q.y, q.m) !== "locked") return;
      card.classList.remove("ready");
      card.classList.add("locked");
      card.setAttribute("aria-disabled", "true");
      var status = card.querySelector(".m-status");
      var open = card.querySelector(".m-open");
      if (status) {
        status.className = "m-status soon";
        status.textContent = "Coming";
      }
      if (open) open.textContent = "Opens 1 " + MONTH_NAMES[q.m - 1];
    });
  }

  document.addEventListener(
    "click",
    function (e) {
      var t = e.target;
      if (t && t.nodeType === 3) t = t.parentElement;
      var btn = t && t.closest ? t.closest("[data-dvc-action]") : null;
      if (!btn) return;
      e.preventDefault();
      go(Number(btn.getAttribute("data-dvc-action")) || null);
    },
    true
  );
  // Back / forward between the cards and the reader
  window.addEventListener("popstate", function () {
    if (!el("dvc-root")) return;
    if (/^\/dvc\/?$/.test(location.pathname)) {
      if (onLanding()) applyHash();
      else window.__dvcToLanding(location.hash);
    } else {
      window.__dvcOpenHref(location.pathname + location.hash);
    }
  });

  window.__dvcApplyHash = applyHash;
  // Called by DVCHost each time the shell is mounted
  window.__dvcBindNav = function () {
    var todayCta = el("todayCta");
    if (todayCta) todayCta.setAttribute("href", window.__dvcToday());
    markLocked();
    applyHash();
  };
})();
