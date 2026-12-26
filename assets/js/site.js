(function () {
  document.documentElement.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function slug(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "link";
  }

  function trackOutbound(link) {
    var product = link.getAttribute("data-track-product") || (link.textContent || "").trim() || "outbound";
    var section = link.getAttribute("data-track-section") || "affiliate";
    var url = link.getAttribute("data-track-url") || link.href;
    var path = "/outbound/" + slug(section) + "/" + slug(product);

    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      window.goatcounter.count({ path: path, title: product, event: true });
    }
    if (typeof window.plausible === "function") {
      window.plausible("Outbound Click", {
        props: { product: product, section: section, url: url }
      });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", "outbound_click", {
        product: product,
        section: section,
        url: url
      });
    }
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[data-track-url], a[rel~='sponsored']");
    if (!link) return;
    trackOutbound(link);
  });

  function setupSearch(root) {
    var input = root.querySelector("[data-product-search-input]");
    var clearBtn = root.querySelector("[data-product-search-clear]");
    var empty = root.querySelector("[data-product-search-empty]");
    var cards = Array.prototype.slice.call(root.querySelectorAll(".product-card"));
    var featuredGrid = root.querySelector("[data-product-group='featured']");
    var partsGrid = root.querySelector("[data-product-group='parts']");
    var partsHead = root.querySelector("[data-product-group-head='parts']");
    if (!input) return;

    function matches(card, query) {
      if (!query) return true;
      var haystack = (card.getAttribute("data-search") || "").toLowerCase();
      return query.split(/\s+/).every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    }

    function apply() {
      var query = input.value.trim().toLowerCase();
      var visible = 0;
      var featuredVisible = 0;
      var partsVisible = 0;

      cards.forEach(function (card) {
        var show = matches(card, query);
        card.hidden = !show;
        if (show) {
          visible += 1;
          if (card.getAttribute("data-track-section") === "parts") partsVisible += 1;
          else featuredVisible += 1;
        }
      });

      if (featuredGrid) featuredGrid.hidden = featuredVisible === 0;
      if (partsGrid) partsGrid.hidden = partsVisible === 0;
      if (partsHead) partsHead.hidden = partsVisible === 0;
      if (empty) empty.hidden = visible !== 0;
      if (clearBtn) clearBtn.hidden = query.length === 0;
    }

    input.addEventListener("input", apply);
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        input.value = "";
        apply();
        input.focus();
      });
    }
    apply();
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-product-browser]"), setupSearch);

  var revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(revealItems, function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  Array.prototype.forEach.call(revealItems, function (el) {
    observer.observe(el);
  });
})();
