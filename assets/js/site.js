(function () {
  document.documentElement.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PAGE_SIZE = 24;
  var catalogCache = null;
  var catalogPromise = null;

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

  function loadCatalog(url) {
    if (catalogCache) return Promise.resolve(catalogCache);
    if (catalogPromise) return catalogPromise;
    catalogPromise = fetch(url, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("catalog " + res.status);
        return res.json();
      })
      .then(function (data) {
        catalogCache = data;
        return data;
      });
    return catalogPromise;
  }

  function tokensMatch(haystack, query) {
    if (!query) return true;
    var hay = String(haystack || "").toLowerCase();
    return query.split(/\s+/).every(function (token) {
      return hay.indexOf(token) !== -1;
    });
  }

  function setupSearch(root) {
    var input = root.querySelector("[data-product-search-input]");
    var clearBtn = root.querySelector("[data-product-search-clear]");
    var empty = root.querySelector("[data-product-search-empty]");
    var cards = Array.prototype.slice.call(root.querySelectorAll(".product-card"));
    var featuredGrid = root.querySelector("[data-product-group='featured']");
    var partsGrid = root.querySelector("[data-product-group='parts']");
    var partsHead = root.querySelector("[data-product-group-head='parts']");
    if (!input) return;

    function apply() {
      var query = input.value.trim().toLowerCase();
      var visible = 0;
      var featuredVisible = 0;
      var partsVisible = 0;

      cards.forEach(function (card) {
        var show = tokensMatch(card.getAttribute("data-search") || "", query);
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
      if (empty) empty.hidden = visible !== 0 || Boolean(query && document.querySelector("[data-catalog-browser]"));
      if (clearBtn) clearBtn.hidden = query.length === 0;

      document.dispatchEvent(new CustomEvent("hs:search", { detail: { query: query } }));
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

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function productHaystack(item) {
    return [item.title, item.full_title, item.category, item.source_category, item.asin].join(" ");
  }

  function sortItems(items, mode) {
    var copy = items.slice();
    var rankKey = mode === "rebought" ? "rank_repeat" : mode === "newest" ? "rank_recent" : "rank_top";
    var ranked = copy.length > 0 && typeof copy[0][rankKey] === "number";
    if (ranked) {
      copy.sort(function (a, b) {
        return (a[rankKey] || 0) - (b[rankKey] || 0);
      });
      return copy;
    }
    if (mode === "rebought") {
      copy.sort(function (a, b) {
        return ((b.times_ordered || 0) - (a.times_ordered || 0)) || ((b.score || 0) - (a.score || 0)) || String(a.title || "").localeCompare(String(b.title || ""));
      });
    } else if (mode === "newest") {
      copy.sort(function (a, b) {
        return String(b.ordered || "").localeCompare(String(a.ordered || "")) || ((b.score || 0) - (a.score || 0));
      });
    } else {
      copy.sort(function (a, b) {
        return ((b.score || 0) - (a.score || 0)) || ((b.times_ordered || 0) - (a.times_ordered || 0)) || String(a.title || "").localeCompare(String(b.title || ""));
      });
    }
    return copy;
  }

  function setupCatalog(root) {
    var url = root.getAttribute("data-catalog-url");
    var list = root.querySelector("[data-catalog-list]");
    var status = root.querySelector("[data-catalog-status]");
    var moreBtn = root.querySelector("[data-catalog-more]");
    var pillsWrap = root.querySelector("[data-catalog-pills]");
    var sortSelect = root.querySelector("[data-catalog-sort]");
    var repeatBtn = root.querySelector("[data-catalog-repeat]");
    if (!url || !list) return;

    var state = {
      products: [],
      categories: [],
      query: "",
      category: "",
      sort: "top",
      repeatOnly: false,
      shown: PAGE_SIZE
    };

    function currentQuery() {
      var input = document.querySelector("[data-product-search-input]");
      return input ? input.value.trim().toLowerCase() : state.query;
    }

    function filtered() {
      var query = currentQuery();
      return state.products.filter(function (item) {
        if (state.category && item.category !== state.category) return false;
        if (state.repeatOnly && !item.repeat_buy) return false;
        return tokensMatch(productHaystack(item), query);
      });
    }

    function renderPills() {
      if (!pillsWrap) return;
      var html = '<button class="catalog-pill' + (!state.category ? " is-active" : "") + '" type="button" data-catalog-category="" aria-pressed="' + (!state.category ? "true" : "false") + '">All</button>';
      state.categories.forEach(function (cat) {
        var on = state.category === cat.name;
        var active = on ? " is-active" : "";
        html += '<button class="catalog-pill' + active + '" type="button" data-catalog-category="' + escapeHtml(cat.name) + '" aria-pressed="' + (on ? "true" : "false") + '">' + escapeHtml(cat.name) + "</button>";
      });
      pillsWrap.innerHTML = html;
    }

    function render() {
      var items = sortItems(filtered(), state.sort);
      var slice = items.slice(0, state.shown);
      list.innerHTML = slice.map(function (item) {
        var badge = item.repeat_buy ? '<span class="catalog-badge">Repeat Buy</span>' : "";
        var title = escapeHtml(item.title);
        var category = escapeHtml(item.category);
        var rawUrl = String(item.url || "");
        var ownBookAsins = ["B0H3F2VDJC", "B0H4M3GCSH", "B0H3VQG17N", "B0H3C33NFL", "B0H2MR7YC3", "B0H2F1MFDP", "B0H1YZLFTD", "B0H1LCLN8Z"];
        var ownBook = ownBookAsins.indexOf(item.asin) !== -1 || ownBookAsins.some(function (asin) { return rawUrl.indexOf(asin) !== -1; });
        if (ownBook) {
          rawUrl = rawUrl.replace(/([?&])tag=[^&]*/g, "$1").replace(/[?&]$/, "").replace("?&", "?");
        }
        var url = escapeHtml(rawUrl);
        var rel = ownBook ? "noopener noreferrer" : "noopener noreferrer sponsored";
        var image = escapeHtml(item.image || "");
        var photo = image
          ? '<img src="' + image + '" alt="' + title + '" width="500" height="500" loading="lazy" decoding="async" referrerpolicy="no-referrer">'
          : '<span class="product-fallback">' + title + "</span>";
        return (
          '<a class="product-card catalog-card" href="' + url + '" target="_blank" rel="' + rel + '"' +
          ' data-track-product="' + title + '"' +
          ' data-track-section="catalog"' +
          ' data-track-url="' + url + '">' +
          '<div class="product-card-img' + (image ? "" : " is-fallback") + '">' + photo + "</div>" +
          '<div class="product-card-body">' +
          '<span class="product-card-title-row">' +
          '<span class="product-card-title">' + title + "</span>" +
          '<span class="product-card-arrow" aria-hidden="true">→</span>' +
          "</span>" +
          '<span class="catalog-row-meta"><span class="catalog-tag">' + category + "</span>" + badge + "</span>" +
          "</div>" +
          "</a>"
        );
      }).join("");

      Array.prototype.forEach.call(list.querySelectorAll("img"), function (img) {
        img.addEventListener("error", function () {
          var stage = img.parentNode;
          if (!stage) return;
          stage.classList.add("is-fallback");
          stage.innerHTML = '<span class="product-fallback">' + (img.getAttribute("alt") || "Product") + "</span>";
        });
      });

      if (status) {
        if (!state.products.length) status.textContent = "Catalog unavailable.";
        else if (!items.length) status.textContent = "No catalog matches. Try another search or category.";
        else status.textContent = "Showing " + slice.length + " of " + items.length + " products";
      }
      if (moreBtn) moreBtn.hidden = slice.length >= items.length;
    }

    function setCategory(name) {
      state.category = name || "";
      state.shown = PAGE_SIZE;
      renderPills();
      render();
    }

    if (pillsWrap) {
      pillsWrap.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-catalog-category]");
        if (!btn) return;
        setCategory(btn.getAttribute("data-catalog-category") || "");
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value || "top";
        state.shown = PAGE_SIZE;
        render();
      });
    }
    if (repeatBtn) {
      repeatBtn.addEventListener("click", function () {
        state.repeatOnly = !state.repeatOnly;
        repeatBtn.classList.toggle("is-active", state.repeatOnly);
        repeatBtn.setAttribute("aria-pressed", state.repeatOnly ? "true" : "false");
        state.shown = PAGE_SIZE;
        render();
      });
    }
    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        state.shown += PAGE_SIZE;
        render();
      });
    }

    document.addEventListener("hs:search", function () {
      state.shown = PAGE_SIZE;
      render();
    });

    document.addEventListener("click", function (event) {
      var door = event.target.closest("[data-category-door]");
      if (!door) return;
      if (!document.body.contains(root)) return;
      event.preventDefault();
      var name = door.getAttribute("data-category-door") || "";
      setCategory(name);
      root.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });

    loadCatalog(url).then(function (data) {
      state.products = data.products || [];
      state.categories = data.categories || [];
      var params = new URLSearchParams(window.location.search);
      var wanted = params.get("category");
      if (wanted) {
        var match = state.categories.filter(function (cat) { return cat.slug === wanted; })[0];
        if (match) state.category = match.name;
      }
      Array.prototype.forEach.call(document.querySelectorAll("[data-category-count]"), function (el) {
        var name = el.getAttribute("data-category-count");
        var cat = state.categories.filter(function (c) { return c.name === name; })[0];
        if (cat) el.textContent = cat.count + " items";
      });
      renderPills();
      render();
      if (window.location.hash === "#catalog") {
        root.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }).catch(function () {
      if (status) status.textContent = "Could not load the catalog. Open the Amazon storefront instead.";
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-product-browser]"), setupSearch);
  Array.prototype.forEach.call(document.querySelectorAll("[data-catalog-browser]"), setupCatalog);

  function setupContentFilters() {
    var root = document.querySelector("[data-content-filters]");
    var list = document.querySelector("[data-content-list]");
    if (!root || !list) return;
    var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-content-filter]"));
    var items = Array.prototype.slice.call(list.querySelectorAll("[data-content-kind]"));

    function filterFromHash() {
      var hash = (window.location.hash || "").replace("#", "").toLowerCase();
      if (hash === "videos" || hash === "video") return "videos";
      if (hash === "articles" || hash === "article") return "articles";
      return "all";
    }

    function apply(filter, updateHash) {
      buttons.forEach(function (button) {
        var on = button.getAttribute("data-content-filter") === filter;
        button.classList.toggle("is-active", on);
        button.setAttribute("aria-pressed", on ? "true" : "false");
      });
      items.forEach(function (item) {
        var kind = item.getAttribute("data-content-kind");
        var show = filter === "all" || (filter === "videos" && kind === "video") || (filter === "articles" && kind === "article");
        item.hidden = !show;
      });
      if (updateHash) {
        var next = filter === "all" ? "#all" : "#" + filter;
        if (window.location.hash !== next) history.replaceState(null, "", next);
      }
    }

    root.addEventListener("click", function (event) {
      var button = event.target.closest("[data-content-filter]");
      if (!button) return;
      apply(button.getAttribute("data-content-filter"), true);
    });
    root.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
      var index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      var next = index;
      if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
      if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      buttons[next].focus();
    });
    window.addEventListener("hashchange", function () {
      apply(filterFromHash(), false);
    });
    apply(filterFromHash(), false);
  }

  setupContentFilters();

  Array.prototype.forEach.call(document.querySelectorAll("pre"), function (pre) {
    if (pre.closest(".code-block")) return;
    var wrap = document.createElement("div");
    wrap.className = "code-block";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    var button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.textContent = "Copy";
    button.addEventListener("click", function () {
      var text = pre.innerText.replace(/\n$/, "");
      function done() {
        button.textContent = "Copied";
        window.setTimeout(function () { button.textContent = "Copy"; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      }
    });
    wrap.appendChild(button);
  });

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
