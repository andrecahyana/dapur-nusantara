import { getProducts } from "./api.js";
import { renderProducts, filterProducts } from "./products.js";

const searchInput = document.querySelector("#search-input");
const productContainer = document.querySelector("#product-list");
const menuCount = document.querySelector("#menu-count");
const filterButtons = document.querySelectorAll(".filter-button");
const yearElement = document.querySelector("#current-year");
const catalogSection = document.querySelector("#katalog");

let allProducts = [];
let activeCategory = "all";

function updateCatalog() {
  const visible = filterProducts(allProducts, searchInput.value.trim(), activeCategory);
  renderProducts(visible);
  menuCount.textContent = `${visible.length} menu ditemukan`;
}

function showError(message) {
  productContainer.replaceChildren();
  const state = document.createElement("div");
  state.className = "state-card error";
  state.innerHTML = `
    <strong style="display:block;margin-bottom:8px">Katalog gagal dimuat</strong>
    <span>${message}</span>
  `;
  const retry = document.createElement("button");
  retry.className = "retry-button";
  retry.type = "button";
  retry.textContent = "Coba lagi";
  retry.addEventListener("click", loadCatalog);
  state.append(document.createElement("br"), retry);
  productContainer.append(state);
  productContainer.setAttribute("aria-busy", "false");
  menuCount.textContent = "Katalog belum tersedia";
}

async function loadCatalog() {
  productContainer.replaceChildren();
  const loading = document.createElement("div");
  loading.className = "state-card";
  loading.innerHTML = `
    <span style="display:inline-block;width:18px;height:18px;border:2px solid #c9d1c9;border-top-color:var(--green);border-radius:50%;animation:spin 0.8s linear infinite;vertical-align:middle;margin-right:8px"></span>
    Sedang memuat menu…
  `;
  productContainer.append(loading);
  productContainer.setAttribute("aria-busy", "true");
  menuCount.textContent = "Menghubungkan ke API…";

  try {
    allProducts = await getProducts();
    updateCatalog();
  } catch (error) {
    console.error("Gagal memuat katalog:", error);
    showError("Periksa koneksi internet, lalu coba lagi.");
  } finally {
    productContainer.setAttribute("aria-busy", "false");
  }
}

searchInput.addEventListener("input", updateCatalog);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    updateCatalog();
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

// Reset pencarian saat logo diklik
document.querySelectorAll('a[href="#beranda"]').forEach((a) => {
  a.addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "all";
    filterButtons.forEach((item) => {
      const isAll = item.dataset.category === "all";
      item.classList.toggle("active", isAll);
      item.setAttribute("aria-pressed", String(isAll));
    });
    if (allProducts.length) updateCatalog();
  });
});

yearElement.textContent = new Date().getFullYear();
loadCatalog();