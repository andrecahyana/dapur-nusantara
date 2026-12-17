const productContainer = document.querySelector("#product-list");

// Ganti dengan nomor WhatsApp bisnis, gunakan kode negara tanpa tanda +.
const WHATSAPP_NUMBER = "6285643996384";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&h=800&q=80";

function formatPrice(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function buildWhatsAppUrl(product) {
  const message = `Halo Dapur Nusantara, saya ingin memesan ${product.name}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createProductCard(product) {
  const card = createElement("article", "product-card");
  const imageWrap = createElement("div", "product-image-wrap");
  const image = createElement("img", "product-image");
  image.src = product.image || FALLBACK_IMAGE;
  image.alt = product.name;
  image.loading = "lazy";
  image.width = 800;
  image.height = 800;
  image.addEventListener("error", () => {
    image.src = FALLBACK_IMAGE;
  }, { once: true });

  const badge = createElement(
    "span",
    `product-badge${product.available ? "" : " out"}`,
    product.available ? product.category : "Stok habis"
  );
  imageWrap.append(image, badge);

  const info = createElement("div", "product-info");
  info.append(
    createElement("span", "product-category", product.category),
    createElement("h3", "", product.name),
    createElement("p", "product-description", product.description)
  );

  const bottom = createElement("div", "product-bottom");
  bottom.append(
    createElement("span", "product-price", formatPrice(product.price)),
    createElement("span", "stock-label", product.available ? `Stok: ${product.stock}` : "Tidak tersedia")
  );

  const order = createElement(
    "a",
    `order-button${product.available ? "" : " disabled"}`,
    product.available ? "Pesan via WhatsApp →" : "Stok sedang habis"
  );

  if (product.available) {
    order.href = buildWhatsAppUrl(product);   // ✅ pakai konstanta
    order.target = "_blank";
    order.rel = "noopener noreferrer";
  } else {
    order.setAttribute("aria-disabled", "true");
    order.removeAttribute("href");
  }

  info.append(bottom, order);
  card.append(imageWrap, info);
  return card;
}

export function renderProducts(products) {
  productContainer.replaceChildren();
  if (products.length === 0) {
    productContainer.append(
      createElement("div", "state-card", "Produk tidak ditemukan. Coba kata kunci atau kategori lain.")
    );
    return;
  }

  const fragment = document.createDocumentFragment();
  products.forEach((product) => fragment.append(createProductCard(product)));
  productContainer.append(fragment);
}

export function filterProducts(products, search, category) {
  const query = search.toLocaleLowerCase("id-ID");
  return products.filter((product) => {
    const matchesSearch = product.name.toLocaleLowerCase("id-ID").includes(query);
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });
}