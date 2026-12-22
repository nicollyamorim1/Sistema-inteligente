const DEFAULT_PRODUCTS = [
  { id: 1, name: "Arroz 5 kg", category: "Mercearia", emoji: "🌾", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 28.90 }, { store: "Supermercado B", price: 25.99 }, { store: "Supermercado C", price: 27.50 }
  ]},
  { id: 2, name: "Feijão Carioca 1 kg", category: "Mercearia", emoji: "🫘", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 8.49 }, { store: "Supermercado B", price: 6.99 }, { store: "Supermercado C", price: 7.75 }
  ]},
  { id: 3, name: "Café Torrado 500g", category: "Mercearia", emoji: "☕", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 22.90 }, { store: "Supermercado B", price: 18.50 }, { store: "Supermercado C", price: 20.10 }
  ]},
  { id: 4, name: "Óleo de Soja 900ml", category: "Mercearia", emoji: "🫗", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 7.89 }, { store: "Supermercado B", price: 6.49 }, { store: "Supermercado C", price: 6.99 }
  ]},
  { id: 5, name: "Leite Integral 1L", category: "Bebidas", emoji: "🥛", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 5.89 }, { store: "Supermercado B", price: 4.99 }, { store: "Supermercado C", price: 5.39 }
  ]},
  { id: 6, name: "Refrigerante Cola 2L", category: "Bebidas", emoji: "🥤", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 10.99 }, { store: "Supermercado B", price: 8.99 }, { store: "Supermercado C", price: 9.80 }
  ]},
  { id: 7, name: "Água Mineral 1,5L", category: "Bebidas", emoji: "💧", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 3.50 }, { store: "Supermercado B", price: 2.49 }, { store: "Supermercado C", price: 2.90 }
  ]},
  { id: 8, name: "Detergente 500ml", category: "Limpeza", emoji: "🧴", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 2.99 }, { store: "Supermercado B", price: 2.19 }, { store: "Supermercado C", price: 2.55 }
  ]},
  { id: 9, name: "Sabão em Pó 1,6 kg", category: "Limpeza", emoji: "🧺", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 24.90 }, { store: "Supermercado B", price: 19.90 }, { store: "Supermercado C", price: 22.40 }
  ]},
  { id: 10, name: "Amaciante 2L", category: "Limpeza", emoji: "🫧", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 16.90 }, { store: "Supermercado B", price: 13.50 }, { store: "Supermercado C", price: 15.20 }
  ]},
  { id: 11, name: "Papel Higiênico 12 un", category: "Higiene", emoji: "🧻", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 21.90 }, { store: "Supermercado B", price: 16.90 }, { store: "Supermercado C", price: 18.90 }
  ]},
  { id: 12, name: "Shampoo 400ml", category: "Higiene", emoji: "🧴", updated: "22/12/2026", offers: [
    { store: "Supermercado A", price: 19.90 }, { store: "Supermercado B", price: 14.99 }, { store: "Supermercado C", price: 17.50 }
  ]}
];

const CATEGORIES = [
  { name: "Mercearia", icon: "🛒", bg: "#fef3c7" },
  { name: "Limpeza", icon: "🧴", bg: "#dbeafe" },
  { name: "Higiene", icon: "💗", bg: "#fce7f3" },
  { name: "Bebidas", icon: "🥤", bg: "#ffedd5" }
];

let state = JSON.parse(localStorage.getItem("comparai_v2")) || {
  products: DEFAULT_PRODUCTS,
  favorites: [1, 3, 5],
  shoppingList: [
    { productId: 1, name: "Arroz 5 kg", qty: 1, checked: false },
    { productId: 5, name: "Leite Integral 1L", qty: 4, checked: false },
    { productId: 11, name: "Papel Higiênico 12 un", qty: 1, checked: false }
  ],
  userName: "Usuário ComparAí",
  darkMode: false
};

let lastScreen = "home";
let currentProductId = null;

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const getBest = (p) => p.offers.reduce((a, b) => (b.price < a.price ? b : a));
const getWorst = (p) => p.offers.reduce((a, b) => (b.price > a.price ? b : a));
const getSavings = (p) => getWorst(p).price - getBest(p).price;

function save() {
  localStorage.setItem("comparai_v2", JSON.stringify(state));
  updateBadges();
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
}

function updateBadges() {
  document.getElementById("side-fav-count").textContent = state.favorites.length;
  document.getElementById("side-list-count").textContent = state.shoppingList.length;
  document.getElementById("existing-products").innerHTML = state.products
    .map((p) => `<option value="${p.name}">`).join("");
}

function goTo(screen) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(`screen-${screen}`).classList.add("active");
  document.querySelectorAll("[data-go]").forEach((el) => {
    if (el.classList.contains("nav-link") || el.classList.contains("nav-item")) {
      el.classList.toggle("active", el.dataset.go === screen);
    }
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (screen === "home") renderHome();
  if (screen === "results") renderResults();
  if (screen === "favorites") renderFavorites();
  if (screen === "list") renderList();
  if (screen === "profile") renderProfile();
}

function productCardHTML(p, origin) {
  const best = getBest(p);
  const worst = getWorst(p);
  const saveVal = worst.price - best.price;
  const pct = worst.price > 0 ? Math.round((saveVal / worst.price) * 100) : 0;
  const isFav = state.favorites.includes(p.id);

  return `
    <article class="product-card" onclick="openDetails(${p.id}, '${origin}')">
      <div class="product-top">
        <div class="product-emoji">${p.emoji || "🛍️"}</div>
        <button class="icon-btn" title="Favoritar" onclick="event.stopPropagation(); toggleFav(${p.id})">${isFav ? "❤️" : "♡"}</button>
      </div>
      <div>
        <span class="badge">Economize ${brl(saveVal)} (${pct}%)</span>
        <h3 style="margin-top:6px;">${p.name}</h3>
        <p class="muted">${p.category} • ${best.store}</p>
      </div>
      <div class="price-row">
        <div>
          <div class="price">${brl(best.price)}</div>
          <div class="old-price">${brl(worst.price)}</div>
        </div>
        <span class="badge blue">${p.offers.length} lojas</span>
      </div>
      <div class="card-actions">
        <button class="primary-btn small full" onclick="event.stopPropagation(); addToList(${p.id}, '${p.name.replace(/'/g, "\\'")}')">+ Lista</button>
      </div>
    </article>
  `;
}

function renderHome() {
  const totalSavings = state.products.reduce((sum, p) => sum + getSavings(p), 0);
  const storesCount = new Set(state.products.flatMap((p) => p.offers.map((o) => o.store))).size;

  document.getElementById("home-stats").innerHTML = `
    <div class="stat-card"><small>Produtos comparados</small><strong>${state.products.length}</strong></div>
    <div class="stat-card"><small>Supermercados</small><strong>${storesCount}</strong></div>
    <div class="stat-card green"><small>Economia potencial</small><strong>${brl(totalSavings)}</strong></div>
  `;

  document.getElementById("categories-grid").innerHTML = CATEGORIES.map((c) => `
    <button class="cat-card" onclick="filterByCategory('${c.name}')">
      <span class="cat-icon" style="background:${c.bg}">${c.icon}</span>
      <span>${c.name}</span>
    </button>
  `).join("");

  const topDeals = [...state.products].sort((a, b) => getSavings(b) - getSavings(a)).slice(0, 6);
  document.getElementById("home-highlights").innerHTML = topDeals.map((p) => productCardHTML(p, "home")).join("");
}

function filterByCategory(cat) {
  document.getElementById("category-filter").value = cat;
  document.getElementById("results-search-input").value = "";
  goTo("results");
}

function renderResults() {
  const q = document.getElementById("results-search-input").value.trim().toLowerCase();
  const cat = document.getElementById("category-filter").value;
  const sort = document.getElementById("sort-filter").value;

  let list = state.products.filter((p) => {
    const matchText = !q || p.name.toLowerCase().includes(q) || p.offers.some((o) => o.store.toLowerCase().includes(q));
    const matchCat = !cat || p.category === cat;
    return matchText && matchCat;
  });

  if (sort === "savings") list.sort((a, b) => getSavings(b) - getSavings(a));
  if (sort === "price-asc") list.sort((a, b) => getBest(a).price - getBest(b).price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

  document.getElementById("results-count").textContent = `${list.length} produto(s) encontrado(s)`;
  document.getElementById("results-list").innerHTML = list.length
    ? list.map((p) => productCardHTML(p, "results")).join("")
    : `<p class="muted">Nenhum produto encontrado com esses filtros.</p>`;
}

function openDetails(id, from) {
  const p = state.products.find((item) => item.id === id);
  if (!p) return;
  currentProductId = id;
  lastScreen = from;

  const best = getBest(p);
  const saveVal = getSavings(p);
  const sortedOffers = [...p.offers].sort((a, b) => a.price - b.price);

  document.getElementById("details-fav-btn").textContent = state.favorites.includes(id) ? "❤️" : "♡";
  document.getElementById("details-content").innerHTML = `
    <div class="details-grid">
      <div class="panel" style="text-align:center;">
        <span class="badge">Economize até ${brl(saveVal)}</span>
        <div style="font-size:4.5rem; margin:16px 0;">${p.emoji || "🛍️"}</div>
        <h2>${p.name}</h2>
        <p class="muted">${p.category} • Atualizado em ${p.updated}</p>
        <div class="price" style="font-size:2.2rem; margin:12px 0;">${brl(best.price)}</div>
        <p class="muted" style="margin-bottom:18px;">Menor preço em <strong>${best.store}</strong></p>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <button class="primary-btn full" onclick="addToList(${p.id}, '${p.name.replace(/'/g, "\\'")}')">☑ Adicionar à minha lista</button>
          <button class="secondary-btn full" onclick="shareProduct(${p.id})">↗ Compartilhar melhor preço</button>
        </div>
      </div>

      <div class="panel">
        <h3 style="margin-bottom:14px;">Comparativo entre lojas</h3>
        ${sortedOffers.map((o, i) => `
          <div class="offer-row ${i === 0 ? "best" : ""}">
            <div>
              <strong>${o.store}</strong>
              ${i === 0 ? `<div class="badge" style="margin-top:4px;">Menor preço</div>` : `<div class="muted">+${brl(o.price - best.price)} mais caro</div>`}
            </div>
            <div class="price">${brl(o.price)}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  goTo("details");
}

function toggleFav(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter((f) => f !== id);
    toast("Removido dos favoritos");
  } else {
    state.favorites.push(id);
    toast("Salvo nos favoritos!");
  }
  save();
  if (currentProductId === id) {
    document.getElementById("details-fav-btn").textContent = state.favorites.includes(id) ? "❤️" : "♡";
  }
  if (document.getElementById("screen-home").classList.contains("active")) renderHome();
  if (document.getElementById("screen-results").classList.contains("active")) renderResults();
  if (document.getElementById("screen-favorites").classList.contains("active")) renderFavorites();
}

function renderFavorites() {
  const favs = state.products.filter((p) => state.favorites.includes(p.id));
  document.getElementById("favorites-list").innerHTML = favs.length
    ? favs.map((p) => productCardHTML(p, "favorites")).join("")
    : `<p class="muted">Você ainda não favoritou nenhum produto.</p>`;
}

function addToList(productId, name) {
  const existing = state.shoppingList.find((i) => i.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    existing.qty += 1;
    toast(`Quantidade de ${name} aumentada!`);
  } else {
    state.shoppingList.push({ productId, name, qty: 1, checked: false });
    toast(`${name} adicionado à lista!`);
  }
  save();
  if (document.getElementById("screen-list").classList.contains("active")) renderList();
}

function renderList() {
  let minTotal = 0;
  let maxTotal = 0;

  state.shoppingList.forEach((item) => {
    const p = state.products.find((prod) => prod.id === item.productId || prod.name.toLowerCase() === item.name.toLowerCase());
    if (p) {
      minTotal += getBest(p).price * item.qty;
      maxTotal += getWorst(p).price * item.qty;
    }
  });

  document.getElementById("list-summary").innerHTML = `
    <div class="stat-card"><small>Estimativa (menor preço)</small><strong>${brl(minTotal)}</strong></div>
    <div class="stat-card"><small>No mercado mais caro</small><strong>${brl(maxTotal)}</strong></div>
    <div class="stat-card green"><small>Sua economia total</small><strong>${brl(maxTotal - minTotal)}</strong></div>
  `;

  document.getElementById("shopping-list").innerHTML = state.shoppingList.length
    ? state.shoppingList.map((item, idx) => {
        const p = state.products.find((prod) => prod.id === item.productId || prod.name.toLowerCase() === item.name.toLowerCase());
        const bestText = p ? `${brl(getBest(p).price * item.qty)} (${getBest(p).store})` : "Preço não cadastrado";
        return `
          <div class="list-item ${item.checked ? "checked" : ""}">
            <label>
              <input type="checkbox" ${item.checked ? "checked" : ""} onchange="toggleCheck(${idx})">
              <div>
                <div class="item-name"><strong>${item.name}</strong></div>
                <small class="muted">${bestText}</small>
              </div>
            </label>
            <div class="qty-box">
              <button onclick="changeQty(${idx}, -1)">-</button>
              <strong>${item.qty}</strong>
              <button onclick="changeQty(${idx}, 1)">+</button>
              <button class="icon-btn" onclick="removeItem(${idx})">✕</button>
            </div>
          </div>
        `;
      }).join("")
    : `<p class="muted">Sua lista está vazia. Adicione itens acima ou pelo catálogo.</p>`;
}

function toggleCheck(i) { state.shoppingList[i].checked = !state.shoppingList[i].checked; save(); renderList(); }
function changeQty(i, d) {
  state.shoppingList[i].qty = Math.max(1, state.shoppingList[i].qty + d);
  save(); renderList();
}
function removeItem(i) { state.shoppingList.splice(i, 1); save(); renderList(); }

function shareProduct(id) {
  const p = state.products.find((item) => item.id === id);
  const best = getBest(p);
  const msg = `ComparAí: ${p.name} por ${brl(best.price)} em ${best.store}!`;
  if (navigator.share) navigator.share({ title: "ComparAí", text: msg });
  else { navigator.clipboard.writeText(msg); toast("Link/preço copiado!"); }
}

function renderProfile() {
  document.getElementById("profile-name-display").textContent = state.userName;
  document.getElementById("profile-avatar").textContent = state.userName.slice(0, 2).toUpperCase();
  document.getElementById("dark-mode-toggle").checked = state.darkMode;
}

function openModal() { document.getElementById("add-modal").classList.remove("hidden"); }
function closeModal() { document.getElementById("add-modal").classList.add("hidden"); }

// Eventos
document.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => goTo(el.dataset.go)));
document.getElementById("home-search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("results-search-input").value = document.getElementById("home-search-input").value;
  goTo("results");
});
document.getElementById("results-search-input").addEventListener("input", renderResults);
document.getElementById("category-filter").addEventListener("change", renderResults);
document.getElementById("sort-filter").addEventListener("change", renderResults);
document.getElementById("clear-search-btn").addEventListener("click", () => {
  document.getElementById("results-search-input").value = "";
  renderResults();
});
document.getElementById("details-back-btn").addEventListener("click", () => goTo(lastScreen));
document.getElementById("details-fav-btn").addEventListener("click", () => toggleFav(currentProductId));
document.getElementById("clear-favs-btn").addEventListener("click", () => {
  state.favorites = []; save(); renderFavorites(); toast("Favoritos limpos");
});
document.getElementById("custom-item-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("custom-item-input");
  if (!input.value.trim()) return;
  addToList(null, input.value.trim());
  input.value = "";
});
document.getElementById("mark-all-btn").addEventListener("click", () => {
  state.shoppingList.forEach((i) => (i.checked = true));
  save(); renderList(); toast("Todos os itens marcados!");
});
document.getElementById("clear-checked-btn").addEventListener("click", () => {
  state.shoppingList = state.shoppingList.filter((i) => !i.checked);
  save(); renderList(); toast("Itens marcados removidos");
});
document.getElementById("dark-mode-toggle").addEventListener("change", (e) => {
  state.darkMode = e.target.checked;
  document.body.classList.toggle("dark", state.darkMode);
  save();
});
document.getElementById("edit-name-btn").addEventListener("click", () => {
  const name = prompt("Como deseja ser chamado(a)?", state.userName);
  if (name && name.trim()) { state.userName = name.trim(); save(); renderProfile(); }
});
document.getElementById("export-data-btn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "comparai-backup.json";
  a.click();
});
document.getElementById("reset-data-btn").addEventListener("click", () => {
  if (!confirm("Restaurar todos os produtos e preços padrão?")) return;
  state.products = DEFAULT_PRODUCTS;
  save(); renderHome(); toast("Catálogo restaurado!");
});

["open-add-modal-side", "open-add-modal-home", "open-add-modal-results"].forEach((id) => {
  document.getElementById(id).addEventListener("click", openModal);
});
document.getElementById("close-add-modal").addEventListener("click", closeModal);
document.getElementById("add-offer-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("offer-product-name").value.trim();
  const category = document.getElementById("offer-category").value;
  const price = parseFloat(document.getElementById("offer-price").value);
  const store = document.getElementById("offer-store").value.trim();
  const today = new Date().toLocaleDateString("pt-BR");

  let prod = state.products.find((p) => p.name.toLowerCase() === name.toLowerCase());
  if (prod) {
    const existingOffer = prod.offers.find((o) => o.store.toLowerCase() === store.toLowerCase());
    if (existingOffer) existingOffer.price = price;
    else prod.offers.push({ store, price });
    prod.updated = today;
  } else {
    state.products.unshift({
      id: Date.now(), name, category, emoji: "🛍️", updated: today, offers: [{ store, price }]
    });
  }
  save();
  closeModal();
  e.target.reset();
  toast("Preço salvo com sucesso!");
  goTo("results");
});

// Inicialização
if (state.darkMode) document.body.classList.add("dark");
updateBadges();
renderHome();