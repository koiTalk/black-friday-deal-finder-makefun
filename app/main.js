// Koi Deals — rendering, search, filters and the deal detail view.
// No network requests: everything is read from DEALS (data.js, loaded first).
(function () {
  var deals = window.DEALS || [];
  var $ = function (id) { return document.getElementById(id); };
  var listEl = $("list"), detailEl = $("detail"), countEl = $("count"), emptyEl = $("empty");

  function money(n) {
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function pct(d) { return Math.round((1 - d.sale / d.regular) * 100); }
  function save(d) { return d.regular - d.sale; }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function linkLabel(d) {
    if (d.linkKind === "store") return "At the store";
    if (d.linkKind === "category") return "Store category page";
    return "Via deal listing";
  }
  function regularLabel(d) {
    return d.regularKind === "comp" ? "comp. value" : "list price";
  }

  function card(d) {
    var p = pct(d);
    return '<article class="card">' +
      '<div class="meta"><span class="badge ' + d.verdict.toLowerCase() + '">' + d.verdict + '</span>' +
      '<span class="tag">' + esc(d.category) + '</span>' +
      '<span class="tag">' + esc(d.store) + '</span></div>' +
      '<h3><a href="#/deal/' + d.id + '">' + esc(d.name) + '</a></h3>' +
      '<div class="price"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="regular">' + money(d.regular) + '</span>' +
      '<span class="save">Save ' + money(save(d)) + ' &middot; ' + p + '% off</span></div>' +
      '<p class="reason">' + esc(d.reason) + '</p>' +
      '<p class="checked">Checked ' + esc(d.checked) + ' &middot; ' + esc(d.source) +
      ' &middot; <span class="linkkind">' + linkLabel(d) + '</span><br>' +
      'Regular price shown is the store&rsquo;s ' + regularLabel(d) + '.</p>' +
      '<div class="actions">' +
      '<a class="buy" href="' + esc(d.link) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' &rarr;</a>' +
      '<a class="details" href="#/deal/' + d.id + '">Details</a>' +
      '</div></article>';
  }

  function filtered() {
    var q = $("q").value.trim().toLowerCase();
    var cat = $("cat").value, store = $("store").value;
    var min = Number($("mindisc").value), sort = $("sort").value;
    var realOnly = $("realonly").checked;
    var out = deals.filter(function (d) {
      if (realOnly && (d.verdict === "FAIR" || d.verdict === "WEAK")) return false;
      if (cat && d.category !== cat) return false;
      if (store && d.store !== store) return false;
      if (pct(d) < min) return false;
      if (q && (d.name + " " + d.store + " " + d.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    out.sort(function (a, b) {
      if (sort === "save") return save(b) - save(a);
      if (sort === "low") return a.sale - b.sale;
      if (sort === "high") return b.sale - a.sale;
      return pct(b) - pct(a);
    });
    return out;
  }

  function renderList() {
    var out = filtered();
    listEl.innerHTML = out.map(card).join("");
    var strong = out.filter(function (d) { return d.verdict === "STRONG"; }).length;
    countEl.innerHTML = out.length + " of " + deals.length + " deals <span>&middot; " + strong + " rated STRONG</span>";
    emptyEl.hidden = out.length !== 0;
    detailEl.hidden = true;
    detailEl.innerHTML = "";
    listEl.hidden = false;
  }

  function renderDetail(id) {
    var d = null;
    for (var i = 0; i < deals.length; i++) if (deals[i].id === id) { d = deals[i]; break; }
    if (!d) { renderList(); return; }
    var p = pct(d);
    listEl.hidden = true;
    countEl.textContent = "";
    emptyEl.hidden = true;
    detailEl.hidden = false;
    detailEl.innerHTML =
      '<a class="back" href="#/">&larr; All 28 deals</a>' +
      '<h2>' + esc(d.name) + '</h2>' +
      '<div class="meta"><span class="badge ' + d.verdict.toLowerCase() + '">' + d.verdict + '</span>' +
      '<span class="tag">' + esc(d.category) + '</span>' +
      '<span class="tag">' + esc(d.store) + '</span></div>' +
      '<div class="price"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="regular">' + money(d.regular) + '</span>' +
      '<span class="save">Save ' + money(save(d)) + ' &middot; ' + p + '% off</span></div>' +
      '<dl>' +
      '<dt>Verdict</dt><dd><strong>' + d.verdict + '</strong> — ' + esc(d.reason) + '</dd>' +
      '<dt>Sale price</dt><dd>' + money(d.sale) + '</dd>' +
      '<dt>Regular price</dt><dd>' + money(d.regular) + ' (' + regularLabel(d) + (d.regularKind === "comp" ? " — Best Buy\u2019s own reference price, not proof the item sold at that price" : "") + ')</dd>' +
      '<dt>Price checked</dt><dd>' + esc(d.checked) + ' — ' + esc(d.source) + '</dd>' +
      '<dt>Link type</dt><dd>' + linkLabel(d) + '</dd>' +
      '</dl>' +
      '<div class="actions"><a class="buy" href="' + esc(d.link) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' &rarr;</a>' +
      '<a class="details" href="#/">Back to all deals</a></div>';
    window.scrollTo(0, 0);
  }

  function route() {
    var m = window.location.hash.match(/^#\/deal\/([\w-]+)/);
    if (m) renderDetail(m[1]); else renderList();
  }

  ["q", "cat", "store", "mindisc", "sort", "realonly"].forEach(function (id) {
    $(id).addEventListener("input", function () {
      if (window.location.hash && window.location.hash !== "#/") window.location.hash = "#/";
      renderList();
    });
  });
  $("reset").addEventListener("click", function () {
    $("q").value = ""; $("cat").value = ""; $("store").value = "";
    $("mindisc").value = "0"; $("sort").value = "pct"; $("realonly").checked = false;
    window.location.hash = "#/";
    renderList();
  });
  window.addEventListener("hashchange", route);
  route();
})();
