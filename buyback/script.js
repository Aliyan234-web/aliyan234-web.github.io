/* ============ BUYBACK DEVICE — Prototype Engine ============ */
(function () {
  "use strict";

  /* ---------- shared: toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }

  /* ---------- shared: mobile nav ---------- */
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", function () { navLinks.classList.toggle("open"); });
  }

  /* ---------- shared: scroll reveal ---------- */
  var shotMode = /[?&]shot=1/.test(window.location.search);
  if (shotMode) {
    document.documentElement.classList.add("shot");
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- shared: newsletter + add-to-cart ---------- */
  document.querySelectorAll("[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      toast("✓ Welcome aboard — your 10% code is on its way");
      form.reset();
    });
  });
  document.querySelectorAll(".add-cart").forEach(function (btn) {
    btn.addEventListener("click", function () { toast("✓ Added to cart — 12-month warranty included"); });
  });

  /* =====================================================
     LISTING PAGE — catalog, filters, sort, search
  ===================================================== */
  function deviceSVG(type, a, b) {
    var uid = type + "-" + Math.random().toString(36).slice(2, 8);
    if (type === "laptop") {
      return '<svg width="150" height="104" viewBox="0 0 150 104" style="filter:drop-shadow(0 12px 14px rgba(7,48,31,.22))"><defs>' +
        '<linearGradient id="lb' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4046"/><stop offset="1" stop-color="#22262a"/></linearGradient>' +
        '<linearGradient id="ls' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".45" stop-color="#ffffff" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="lbase' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb8b1"/><stop offset="1" stop-color="#79847c"/></linearGradient></defs>' +
        '<rect x="16" y="6" width="118" height="78" rx="8" fill="url(#lb' + uid + ')"/><rect x="22" y="12" width="106" height="66" rx="4" fill="' + b + '"/><path d="M22 62 L58 34 L86 52 L106 30 L128 48 L128 78 L22 78 Z" fill="' + a + '" opacity=".55"/><rect x="22" y="12" width="106" height="66" rx="4" fill="url(#ls' + uid + ')"/><path d="M4 92 h142 l8 8 H-4z" fill="url(#lbase' + uid + ')"/></svg>';
    }
    if (type === "tablet") {
      return '<svg width="104" height="136" viewBox="0 0 118 140" style="filter:drop-shadow(0 12px 14px rgba(7,48,31,.22))"><defs>' +
        '<linearGradient id="tb' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4046"/><stop offset="1" stop-color="#20242a"/></linearGradient>' +
        '<linearGradient id="ts' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>' +
        '<rect x="6" y="4" width="106" height="132" rx="12" fill="url(#tb' + uid + ')"/><rect x="12" y="10" width="94" height="120" rx="7" fill="' + b + '"/><path d="M12 96 L44 62 L68 82 L88 56 L106 76 L106 130 L12 130 Z" fill="' + a + '" opacity=".5"/><circle cx="59" cy="34" r="11" fill="none" stroke="' + a + '" stroke-width="3"/><rect x="12" y="10" width="94" height="120" rx="7" fill="url(#ts' + uid + ')"/></svg>';
    }
    if (type === "watch") {
      return '<svg width="72" height="116" viewBox="0 0 70 112" style="filter:drop-shadow(0 10px 12px rgba(7,48,31,.22))"><defs>' +
        '<linearGradient id="wb' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#33383e"/><stop offset="1" stop-color="#1b1e22"/></linearGradient>' +
        '<linearGradient id="ws' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".45"/><stop offset=".55" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>' +
        '<rect x="22" y="2" width="26" height="22" rx="8" fill="' + a + '"/><rect x="22" y="88" width="26" height="22" rx="8" fill="' + a + '"/><rect x="8" y="20" width="54" height="72" rx="16" fill="url(#wb' + uid + ')"/><rect x="13" y="25" width="44" height="62" rx="12" fill="' + b + '"/><rect x="13" y="25" width="44" height="62" rx="12" fill="url(#ws' + uid + ')"/><text x="35" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="#0b3d2e" font-family="Inter,Arial">10:09</text><text x="35" y="72" text-anchor="middle" font-size="8" fill="#5c6f64" font-family="Inter,Arial">TUE 12</text></svg>';
    }
    /* phone */
    return '<svg width="82" height="134" viewBox="0 0 86 140" style="filter:drop-shadow(0 12px 14px rgba(7,48,31,.25))"><defs>' +
      '<linearGradient id="pb' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#33383e"/><stop offset="1" stop-color="#16191d"/></linearGradient>' +
      '<linearGradient id="ps' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".38"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>' +
      '<rect x="4" y="2" width="78" height="136" rx="17" fill="url(#pb' + uid + ')"/><rect x="9" y="8" width="68" height="118" rx="12" fill="' + a + '"/><rect x="9" y="8" width="68" height="118" rx="12" fill="url(#ps' + uid + ')"/><circle cx="43" cy="40" r="16" fill="none" stroke="' + b + '" stroke-width="3"/><path d="M34 40 l7 7 l13 -15" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="43" y="104" text-anchor="middle" fill="#eaf5ee" font-size="9" font-weight="700" font-family="Inter,Arial">CERTIFIED</text><rect x="30" y="131" width="26" height="3" rx="2" fill="#c9a227"/></svg>';
  }

  var PRODUCTS = [
    { id: 1,  brand: "Apple",   name: "iPhone 14 Pro",        spec: "256GB · Deep Purple",    type: "phone",  price: 639,  was: 999,  cond: "Like New", storage: "256GB", rating: 4.9, reviews: 612, pop: 98, added: 12, a: "#3a4a42", b: "#bfe6cf" },
    { id: 2,  brand: "Apple",   name: "MacBook Air M2 13″",   spec: "256GB SSD · Midnight", type: "laptop", price: 679,  was: 1099, cond: "Excellent", storage: "256GB", rating: 4.8, reviews: 438, pop: 95, added: 10, a: "#0e5c3f", b: "#dcefe2" },
    { id: 3,  brand: "Samsung", name: "Galaxy S23",           spec: "128GB · Phantom Black", type: "phone",  price: 419,  was: 749,  cond: "Excellent", storage: "128GB", rating: 4.7, reviews: 356, pop: 90, added: 8,  a: "#28455c", b: "#bfe6cf" },
    { id: 4,  brand: "Apple",   name: "Watch Series 8 45mm",  spec: "GPS · Sport Band",      type: "watch",  price: 235,  was: 399,  cond: "Like New", storage: null,    rating: 4.8, reviews: 289, pop: 87, added: 9,  a: "#7a4b12", b: "#f6ecd2" },
    { id: 5,  brand: "Apple",   name: "iPhone 13",            spec: "128GB · Midnight",      type: "phone",  price: 389,  was: 599,  cond: "Good",      storage: "128GB", rating: 4.6, reviews: 723, pop: 92, added: 5,  a: "#4b4237", b: "#bfe6cf" },
    { id: 6,  brand: "Google",  name: "Pixel 8 Pro",          spec: "256GB · Bay Blue",      type: "phone",  price: 549,  was: 899,  cond: "Like New", storage: "256GB", rating: 4.8, reviews: 274, pop: 88, added: 11, a: "#33523c", b: "#bfe6cf" },
    { id: 7,  brand: "Dell",    name: "XPS 13 (9310)",        spec: "512GB SSD · i7 · 16GB", type: "laptop", price: 749,  was: 1199, cond: "Excellent", storage: "512GB", rating: 4.7, reviews: 198, pop: 84, added: 9,  a: "#0e5c3f", b: "#e3efe6" },
    { id: 8,  brand: "Apple",   name: "iPad Air 5",           spec: "256GB · Wi-Fi · Blue",  type: "tablet", price: 429,  was: 679,  cond: "Like New", storage: "256GB", rating: 4.9, reviews: 318, pop: 93, added: 7,  a: "#0e5c3f", b: "#dcefe2" },
    { id: 9,  brand: "Samsung", name: "Galaxy Tab S8",        spec: "128GB · Graphite",      type: "tablet", price: 329,  was: 649,  cond: "Good",      storage: "128GB", rating: 4.5, reviews: 167, pop: 80, added: 4,  a: "#5c3a5e", b: "#eee7f3" },
    { id: 10, brand: "HP",      name: "EliteBook 840 G8",     spec: "512GB SSD · i5 · 16GB", type: "laptop", price: 459,  was: 899,  cond: "Good",      storage: "512GB", rating: 4.4, reviews: 143, pop: 76, added: 3,  a: "#0e5c3f", b: "#e8f1ec" },
    { id: 11, brand: "Lenovo",  name: "ThinkPad X1 Carbon",   spec: "1TB SSD · i7 · 16GB",   type: "laptop", price: 829,  was: 1449, cond: "Excellent", storage: "1TB",   rating: 4.7, reviews: 156, pop: 82, added: 6,  a: "#7a2020", b: "#f3e7e7" },
    { id: 12, brand: "Google",  name: "Pixel 7",              spec: "128GB · Obsidian",      type: "phone",  price: 299,  was: 599,  cond: "Excellent", storage: "128GB", rating: 4.5, reviews: 289, pop: 85, added: 2,  a: "#3d3d3d", b: "#e6e6e6" },
    { id: 13, brand: "Samsung", name: "Galaxy Watch 5 44mm",  spec: "LTE · Graphite",        type: "watch",  price: 159,  was: 279,  cond: "Excellent", storage: null,    rating: 4.6, reviews: 204, pop: 78, added: 13, a: "#3d4a55", b: "#dfe9f2" }
  ];

  function stars(r) {
    var full = Math.round(r);
    var s = "";
    for (var i = 0; i < 5; i++) s += i < full ? "★" : "☆";
    return s;
  }
  function badgeClass(cond) {
    return cond === "Like New" ? "badge-likenew" : cond === "Excellent" ? "badge-excellent" : "badge-good";
  }
  function discount(p) { return Math.round((1 - p.price / p.was) * 100); }

  var grid = document.getElementById("shopGrid");
  if (grid) {
    var countEl = document.getElementById("resultCount");
    var chipsEl = document.getElementById("activeChips");
    var sortSel = document.getElementById("sortSelect");
    var searchInput = document.getElementById("searchInput");

    function selected(group) {
      return Array.prototype.map.call(
        document.querySelectorAll('input[data-filter="' + group + '"]:checked'),
        function (i) { return i.value; }
      );
    }
    function priceMatch(p, ranges) {
      return ranges.some(function (r) {
        var parts = r.split("-");
        return p.price >= +parts[0] && p.price < +parts[1];
      });
    }
    function currentList() {
      var brands = selected("brand"), prices = selected("price"),
          conds = selected("condition"), storages = selected("storage"),
          ratings = selected("rating");
      var q = searchInput && searchInput.value ? searchInput.value.trim().toLowerCase() : "";
      var list = PRODUCTS.filter(function (p) {
        if (brands.length && brands.indexOf(p.brand) === -1) return false;
        if (prices.length && !priceMatch(p, prices)) return false;
        if (conds.length && conds.indexOf(p.cond) === -1) return false;
        if (storages.length && storages.indexOf(p.storage) === -1) return false;
        if (ratings.length && !ratings.some(function (r) { return p.rating >= +r; })) return false;
        if (q && (p.brand + " " + p.name + " " + p.spec).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var mode = sortSel.value;
      list.sort(function (x, y) {
        if (mode === "price-asc") return x.price - y.price;
        if (mode === "price-desc") return y.price - x.price;
        if (mode === "newest") return y.added - x.added;
        if (mode === "discount") return discount(y) - discount(x);
        return y.pop - x.pop;
      });
      return list;
    }
    function renderChips() {
      var labels = [];
      document.querySelectorAll("input[data-filter]:checked").forEach(function (i) {
        labels.push({ value: i.value, group: i.getAttribute("data-filter") });
      });
      chipsEl.innerHTML = labels.map(function (l) {
        return '<span class="chip">' + l.value + '<button data-unchip="' + l.group + '" data-val="' + l.value + '" aria-label="Remove filter">✕</button></span>';
      }).join("");
      chipsEl.querySelectorAll("[data-unchip]").forEach(function (b) {
        b.addEventListener("click", function () {
          var box = document.querySelector('input[data-filter="' + b.getAttribute("data-unchip") + '"][value="' + b.getAttribute("data-val") + '"]');
          if (box) { box.checked = false; render(); }
        });
      });
    }
    function render() {
      var list = currentList();
      countEl.textContent = list.length;
      if (!list.length) {
        grid.innerHTML = '<div class="empty-msg"><b>No devices match those filters.</b><br>Try widening the price range or clearing a condition.</div>';
      } else {
        grid.innerHTML = list.map(function (p) {
          var link = p.id === 2 ? "product-mac.html" : "product.html";
          return '<article class="p-card">' +
            '<a class="p-media" href="' + link + '">' + deviceSVG(p.type, p.a, p.b) + '<span class="disc">−' + discount(p) + '%</span></a>' +
            '<div class="p-body">' +
              '<span class="p-brand">' + p.brand + '</span>' +
              '<a class="p-title" href="' + link + '">' + p.name + '</a>' +
              '<div class="p-meta">' + p.spec + '</div>' +
              '<div class="p-stars">' + stars(p.rating) + '<span>' + p.rating.toFixed(1) + ' (' + p.reviews + ')</span></div>' +
              '<span class="badge ' + badgeClass(p.cond) + '">' + p.cond + '</span>' +
              '<div class="p-price"><b>$' + p.price + '</b><s>$' + p.was + '</s></div>' +
              '<div class="p-actions"><a class="btn btn-primary" href="' + link + '">View Deal</a><button class="btn btn-ghost mini add-cart" aria-label="Add to cart"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.7"/><circle cx="17" cy="20" r="1.7"/><path d="M2.5 3.5h2.2l2.5 12h10.6l1.9-8.5H6"/></svg></button></div>' +
            '</div></article>';
        }).join("");
        grid.querySelectorAll(".add-cart").forEach(function (btn) {
          btn.addEventListener("click", function () { toast("✓ Added to cart — 12-month warranty included"); });
        });
      }
      renderChips();
    }
    document.querySelectorAll("input[data-filter]").forEach(function (i) {
      i.addEventListener("change", render);
    });
    sortSel.addEventListener("change", render);
    if (searchInput) searchInput.addEventListener("input", render);
    var clearBtn = document.getElementById("clearFilters");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      document.querySelectorAll("input[data-filter]").forEach(function (i) { i.checked = false; });
      render();
    });
    var fToggle = document.getElementById("filtersToggle");
    var fPanel = document.getElementById("filtersPanel");
    if (fToggle && fPanel) fToggle.addEventListener("click", function () {
      var open = fPanel.classList.toggle("open");
      var lbl = fToggle.querySelector("span");
      if (lbl) lbl.textContent = open ? "Hide Filters" : "Show Filters";
    });
    render();
  }

  /* =====================================================
     PRODUCT PAGE — gallery, options, quantity, cart
  ===================================================== */
  var mainVisual = document.getElementById("mainVisual");
  if (mainVisual) {
    var PD = window.PD || {};
    var VIEWS = PD.views || {
      front: '<svg width="170" height="290" viewBox="0 0 150 240" style="filter:drop-shadow(0 22px 26px rgba(7,48,31,.30))"><defs><linearGradient id="fg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f7a54"/><stop offset="1" stop-color="#0b3d2e"/></linearGradient><linearGradient id="fgloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".45" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs><rect x="8" y="4" width="134" height="232" rx="30" fill="#101613"/><rect x="16" y="12" width="118" height="216" rx="23" fill="url(#fg1)"/><rect x="16" y="12" width="118" height="216" rx="23" fill="url(#fgloss)"/><rect x="52" y="20" width="46" height="16" rx="8" fill="#101613"/><circle cx="75" cy="120" r="36" fill="none" stroke="#c9a227" stroke-width="3"/><path d="M58 120 l12 12 l24 -26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="75" y="192" text-anchor="middle" fill="#eaf5ee" font-size="13" font-weight="700" font-family="Inter,Arial">6.1″ ProMotion OLED</text><text x="75" y="212" text-anchor="middle" fill="#9db8a7" font-size="10" font-family="Inter,Arial">Always-On · 120Hz · Face ID</text></svg><div style="height:28px"></div>',
      back: '<svg width="170" height="290" viewBox="0 0 150 240" style="filter:drop-shadow(0 22px 26px rgba(7,48,31,.30))"><rect x="8" y="4" width="134" height="232" rx="30" fill="#3a2d4d"/><rect x="8" y="4" width="134" height="232" rx="30" fill="url(#bg1)"/><rect x="8" y="4" width="134" height="232" rx="30" fill="url(#bgloss)"/><rect x="20" y="18" width="62" height="62" rx="18" fill="#2c2139"/><circle cx="40" cy="38" r="11" fill="#14100d"/><circle cx="62" cy="38" r="11" fill="#14100d"/><circle cx="40" cy="60" r="11" fill="#14100d"/><circle cx="40" cy="38" r="5" fill="#3d5a74"/><circle cx="62" cy="38" r="5" fill="#3d5a74"/><circle cx="40" cy="60" r="5" fill="#3d5a74"/><circle cx="52" cy="33" r="2" fill="#cfe6ff"/><circle cx="63" cy="61" r="4" fill="#f6ecd2"/><text x="75" y="150" text-anchor="middle" fill="#e9e2f5" font-size="15" font-weight="800" font-family="Inter,Arial">iPhone 14 Pro</text><text x="75" y="172" text-anchor="middle" fill="#b3a6cc" font-size="10" font-family="Inter,Arial">48MP Pro Camera System · Deep Purple</text><defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#574a75"/><stop offset="1" stop-color="#2c2139"/></linearGradient><linearGradient id="bgloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".28"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs></svg><div style="height:28px"></div>',
      side: '<svg width="90" height="290" viewBox="0 0 60 240" style="filter:drop-shadow(0 18px 20px rgba(7,48,31,.28))"><defs><linearGradient id="sg1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b5a8f"/><stop offset=".5" stop-color="#3a2d4d"/><stop offset="1" stop-color="#241b33"/></linearGradient></defs><rect x="18" y="4" width="24" height="232" rx="11" fill="url(#sg1)"/><rect x="42" y="52" width="4" height="34" rx="2" fill="#c9a227"/><rect x="14" y="66" width="4" height="22" rx="2" fill="#8f83ad"/><rect x="14" y="94" width="4" height="22" rx="2" fill="#8f83ad"/></svg><div style="text-align:center;font-size:13px;color:#5c6f64;margin-top:8px">Surgical-grade stainless steel frame · 7.85mm thin</div>',
      detail: '<svg width="240" height="240" viewBox="0 0 200 200" style="filter:drop-shadow(0 18px 22px rgba(7,48,31,.30))"><defs><radialGradient id="lens1" cx=".38" cy=".34" r=".85"><stop offset="0" stop-color="#5d84a8"/><stop offset=".55" stop-color="#2c4258"/><stop offset="1" stop-color="#10161c"/></radialGradient></defs><rect x="10" y="10" width="180" height="180" rx="42" fill="#2c2139"/><circle cx="62" cy="62" r="30" fill="#14100d"/><circle cx="128" cy="62" r="30" fill="#14100d"/><circle cx="62" cy="128" r="30" fill="#14100d"/><circle cx="62" cy="62" r="15" fill="url(#lens1)"/><circle cx="128" cy="62" r="15" fill="url(#lens1)"/><circle cx="62" cy="128" r="15" fill="url(#lens1)"/><circle cx="57" cy="57" r="5" fill="#cfe6ff"/><circle cx="123" cy="57" r="5" fill="#cfe6ff"/><circle cx="57" cy="123" r="5" fill="#cfe6ff"/><circle cx="130" cy="130" r="10" fill="#f6ecd2"/><rect x="112" y="160" width="66" height="18" rx="9" fill="#c9a227"/><text x="145" y="173" text-anchor="middle" font-size="10" font-weight="800" fill="#241b00" font-family="Inter,Arial">LiDAR</text></svg><div style="text-align:center;font-size:13px;color:#5c6f64;margin-top:8px">48MP main · Ultra Wide · 3× Telephoto — all lenses scratch-free</div>'
    };
    var THUMB_SVG = PD.thumbs || {
      front: '<svg width="44" height="66" viewBox="0 0 86 140"><defs><linearGradient id="tf1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f7a54"/><stop offset="1" stop-color="#0b3d2e"/></linearGradient></defs><rect x="4" y="2" width="78" height="136" rx="17" fill="#23282d"/><rect x="9" y="8" width="68" height="118" rx="12" fill="url(#tf1)"/></svg>',
      back: '<svg width="44" height="66" viewBox="0 0 86 140"><rect x="4" y="2" width="78" height="136" rx="17" fill="#3a2d4d"/><rect x="12" y="10" width="36" height="36" rx="10" fill="#2c2139"/><circle cx="24" cy="22" r="6" fill="#14100d"/><circle cx="36" cy="22" r="6" fill="#14100d"/><circle cx="24" cy="34" r="6" fill="#14100d"/></svg>',
      side: '<svg width="20" height="66" viewBox="0 0 30 140"><rect x="8" y="2" width="14" height="136" rx="7" fill="#3a2d4d"/><rect x="22" y="30" width="3" height="20" rx="1.5" fill="#c9a227"/></svg>',
      detail: '<svg width="56" height="56" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="22" fill="#2c2139"/><circle cx="34" cy="34" r="14" fill="#14100d"/><circle cx="66" cy="34" r="14" fill="#14100d"/><circle cx="34" cy="66" r="14" fill="#14100d"/><circle cx="34" cy="34" r="6" fill="#3d5a74"/><circle cx="66" cy="34" r="6" fill="#3d5a74"/><circle cx="34" cy="66" r="6" fill="#3d5a74"/></svg>'
    };
    mainVisual.innerHTML = VIEWS.front;
    document.querySelectorAll("#thumbs .thumb").forEach(function (th) {
      var v = th.getAttribute("data-view");
      th.innerHTML = THUMB_SVG[v] || "";
      th.addEventListener("click", function () {
        document.querySelectorAll("#thumbs .thumb").forEach(function (x) { x.classList.remove("active"); });
        th.classList.add("active");
        mainVisual.innerHTML = VIEWS[v];
      });
    });

    /* condition pills update price */
    var priceEl = document.getElementById("pdPrice");
    var condName = document.getElementById("condName");
    document.querySelectorAll("#condPills .pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll("#condPills .pill").forEach(function (x) { x.classList.remove("active"); });
        pill.classList.add("active");
        priceEl.textContent = "$" + pill.getAttribute("data-price");
        if (condName) condName.textContent = pill.getAttribute("data-cond");
      });
    });
    /* storage / colour / RAM pills */
    ["storagePills", "colorPills", "ramPills"].forEach(function (id) {
      var row = document.getElementById(id);
      if (!row) return;
      row.querySelectorAll(".pill").forEach(function (pill) {
        pill.addEventListener("click", function () {
          row.querySelectorAll(".pill").forEach(function (x) { x.classList.remove("active"); });
          pill.classList.add("active");
        });
      });
    });
    /* quantity */
    var qty = document.getElementById("qtyInput");
    var plus = document.getElementById("qtyPlus"), minus = document.getElementById("qtyMinus");
    if (qty && plus && minus) {
      plus.addEventListener("click", function () { qty.value = Math.min(9, +qty.value + 1); });
      minus.addEventListener("click", function () { qty.value = Math.max(1, +qty.value - 1); });
    }
    /* cart actions */
    var cartCount = document.getElementById("cartCount");
    var addBtn = document.getElementById("addCartBtn");
    var buyBtn = document.getElementById("buyNowBtn");
    var h1 = document.querySelector(".pd-info h1");
    var prodName = h1 ? h1.textContent.split("—")[0].trim() : "Device";
    if (addBtn) addBtn.addEventListener("click", function () {
      if (cartCount) cartCount.textContent = +cartCount.textContent + (+qty.value || 1);
      toast("✓ " + prodName + " added to cart");
    });
    if (buyBtn) buyBtn.addEventListener("click", function () {
      toast("→ Secure checkout — 12-month warranty & 7-day returns included");
    });
  }
})();
