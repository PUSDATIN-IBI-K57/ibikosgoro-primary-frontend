ibiInitPage(function () {
  const grid = document.getElementById("kb-grid");
  const empty = document.getElementById("kb-empty");
  const countEl = document.getElementById("kb-count");
  const search = document.getElementById("kb-search");
  const filters = document.getElementById("kb-filters");
  const browser = document.getElementById("kb-browser");
  const articleHost = document.getElementById("kb-article");

  const categoryTabs = [{ id: "semua", label: "Semua" }, ...IBI_KB_CATEGORIES];
  let activeCategory = "semua";
  let query = "";

  filters.innerHTML = categoryTabs
    .map(
      (cat) => `<button type="button" data-category="${cat.id}" aria-pressed="${cat.id === "semua"}">${ibiEscape(cat.label)}</button>`
    )
    .join("");

  function plainBody(article) {
    return article.body.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  }

  function filtered() {
    const q = query.trim().toLowerCase();
    return IBI_KB.filter((a) => {
      const inCategory = activeCategory === "semua" || a.category === activeCategory;
      if (!inCategory) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        plainBody(a).toLowerCase().includes(q)
      );
    });
  }

  function renderGrid() {
    const items = filtered();
    countEl.textContent = `${items.length} dari ${IBI_KB.length} panduan`;
    grid.innerHTML = items
      .map((a) => {
        const cat = IBI_KB_CATEGORIES.find((c) => c.id === a.category) || { label: "Panduan", icon: "book" };
        return `<button type="button" class="kb-card" data-article="${a.id}">
          <span class="kb-card__cat">${icon(cat.icon, "", 14)}<span>${ibiEscape(cat.label)}</span></span>
          <span class="kb-card__title">${ibiEscape(a.title)}</span>
          <span class="kb-card__excerpt">${ibiEscape(a.excerpt)}</span>
          <span class="kb-card__foot">
            <span>${a.readTime} menit baca</span>
            ${icon("arrowRight")}
          </span>
        </button>`;
      })
      .join("");
    empty.classList.toggle("hide", items.length > 0);
  }

  function openArticle(id, push) {
    const a = IBI_KB.find((x) => x.id === id);
    if (!a) return;
    const cat = IBI_KB_CATEGORIES.find((c) => c.id === a.category) || { label: "Panduan", icon: "book" };
    browser.classList.add("hide");
    articleHost.classList.remove("hide");
    articleHost.innerHTML = `<button type="button" class="btn btn--outline btn--sm" id="kb-back">
        ${icon("arrowRight", "flip-x")} Semua panduan
      </button>
      <article class="article mt-3">
        <p class="eyebrow">${ibiEscape(cat.label)}</p>
        <h2>${ibiEscape(a.title)}</h2>
        <div class="article__meta">
          <span class="tag">${a.readTime} menit baca</span>
          <span class="tag">Diperbarui ${ibiDate(a.updated + "T00:00:00")}</span>
          <span class="tag">Ditinjau tim Pusdatin</span>
        </div>
        ${a.body}
        <hr class="hr">
        <div class="btn-row">
          <a class="btn btn--primary btn--sm" href="tiket.html?kategori=${encodeURIComponent(a.category)}">Buat tiket bila belum selesai</a>
          <button type="button" class="btn btn--outline btn--sm" id="kb-back-2">Lihat panduan lain</button>
        </div>
      </article>`;

    document.getElementById("kb-back").addEventListener("click", () => closeArticle(true));
    document.getElementById("kb-back-2").addEventListener("click", () => closeArticle(true));

    if (push) history.pushState(null, "", `pengetahuan.html#${a.id}`);
    window.scrollTo({ top: 0, behavior: ibiScrollBehavior() });
  }

  function closeArticle(updateHistory = false) {
    articleHost.classList.add("hide");
    articleHost.innerHTML = "";
    browser.classList.remove("hide");
    if (updateHistory && window.location.hash) {
      history.pushState(null, "", "pengetahuan.html");
    }
    renderGrid();
    window.scrollTo({ top: 0, behavior: ibiScrollBehavior() });
    search.focus();
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-category]");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    filters.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b === btn));
    });
    renderGrid();
  });

  search.addEventListener("input", () => {
    query = search.value;
    renderGrid();
  });

  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-article]");
    if (card) openArticle(card.dataset.article, true);
  });

  renderGrid();

  function syncFromHash() {
    const id = window.location.hash.replace("#", "");
    if (id && IBI_KB.some((a) => a.id === id)) {
      openArticle(id, false);
    } else if (!articleHost.classList.contains("hide")) {
      closeArticle(false);
    }
  }

  syncFromHash();
  window.addEventListener("hashchange", syncFromHash);
  window.addEventListener("popstate", syncFromHash);
});
