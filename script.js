
const PRODUCTS = [
  {
    id: "laptop",
    name: "Nova Blade 16 OLED",
    category: "Gaming Laptop",
    price: "₹1,84,990",
    slot: "slot-left",
    // IMAGE PLACEHOLDER: e.g. "assets/nova-blade-16.png"
    image: "b401aa485f015d0e62242f52f805ee3c.png",
    imageLabel: "Laptop Image",
    description:
      "Built for high-refresh competitive play and heavy creative workloads in a thin anodized chassis with vapor-chamber cooling.",
    specs: [
      "16-inch QHD+ 240Hz OLED Display",
      "Next-Gen Multi-Core CPU & RTX Graphics",
      "32GB DDR5 RAM · 1TB PCIe Gen 4 SSD",
      "Per-key RGB mechanical-feel keyboard"
    ],
    highlights: ["240Hz OLED", "Vapor Cooling", "2.1 kg"]
  },
  {
    id: "headset",
    name: "Pulse X7 Wireless",
    category: "Audio Headset",
    price: "₹11,490",
    slot: "slot-top",
    // IMAGE PLACEHOLDER: e.g. "assets/pulse-x7.png"
    image: "72a4aa8bb685e63b9bf89c66ef206804.png",
    imageLabel: "Headset Image",
    description:
      "Ultra-low-latency 2.4GHz spatial audio with breathable memory-foam ear cushions and a detachable noise-canceling boom mic.",
    specs: [
      "50mm Neodymium Custom-Tuned Drivers",
      "Dual Mode: 2.4GHz Wireless & Bluetooth 5.3",
      "Up to 45 hours battery life",
      "Detachable broadcast-grade mic"
    ],
    highlights: ["45h Battery", "Spatial 7.1", "260g"]
  },
  {
    id: "controller",
    name: "Arc Pro Wireless Controller",
    category: "Controller",
    price: "₹6,990",
    slot: "slot-bottom",
    // IMAGE PLACEHOLDER: e.g. "assets/arc-pro.png"
    image: "fbacce97ead93238207686dbb7a1ef32.png",
    imageLabel: "Controller Image",
    description:
      "Zero-drift Hall-effect thumbsticks paired with hair-trigger locks and tactile micro-switch face buttons for split-second inputs.",
    specs: [
      "Hall-effect magnetic thumbsticks",
      "2 programmable rear paddle buttons",
      "1000Hz wired polling rate",
      "Works with PC, Console & Mobile"
    ],
    highlights: ["Hall Effect", "1000Hz", "Back Paddles"]
  },
  {
    id: "pc",
    name: "Vortex Rig Pro",
    category: "Desktop PC",
    price: "₹2,29,990",
    slot: "slot-right",
    // IMAGE PLACEHOLDER: e.g. "assets/vortex-rig.png"
    image: "fe7ab08a9c3d06a77aa18e7d827b7c60.png",
    imageLabel: "PC Tower Image",
    description:
      "High-airflow tempered glass tower engineered for whisper-quiet 4K gaming, streaming, and zero-bottleneck upgrades.",
    specs: [
      "360mm AIO Liquid CPU Cooler",
      "64GB DDR5 High-Speed Memory",
      "2TB NVMe SSD + Dual Expansion Slots",
      "Tool-less quick-access side panels"
    ],
    highlights: ["4K Ready", "AIO Cooled", "Mesh Flow"]
  }
];

const views = {
  home: document.getElementById("view-home"),
  catalog: document.getElementById("view-catalog"),
  detail: document.getElementById("view-detail")
};

const bentoGrid = document.getElementById("bentoGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const cartCountEl = document.getElementById("cartCount");
const toastEl = document.getElementById("toast");

let currentView = "home";
let currentProduct = PRODUCTS[0];
let cartCount = 0;
let toastTimer;

// Smooth screen switcher
function switchView(targetView) {
  if (targetView === currentView || !views[targetView]) return;

  const outgoing = views[currentView];
  const incoming = views[targetView];

  outgoing.classList.remove("active");
  outgoing.classList.add("leaving");

  setTimeout(() => {
    outgoing.classList.remove("leaving");
    incoming.classList.add("active");
    currentView = targetView;
    updateNavActive(targetView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 240);
}

function updateNavActive(viewName) {
  document.querySelectorAll(".nav-link").forEach((btn) => {
    const isMatch =
      btn.dataset.view === viewName ||
      (viewName === "detail" && btn.dataset.view === "catalog");
    btn.classList.toggle("active", isMatch);
  });
}

// Render Catalog Bento Grid
function renderCatalog(filterText = "") {
  const query = filterText.trim().toLowerCase();
  const filtered = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  );

  bentoGrid.innerHTML = "";
  emptyState.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = `bento-card ${product.slot}`;

    // IMAGE PLACEHOLDER: Automatically uses <img> once you set product.image above
    const mediaHTML = product.image
      ? `<img src="${product.image}" alt="${product.name}" />`
      : `<span>${product.imageLabel}</span>`;

    card.innerHTML = `
      <div class="img-placeholder">${mediaHTML}</div>
      <div class="bento-info">
        <h3>${product.name}</h3>
        <span class="bento-price">${product.price}</span>
      </div>
    `;

    card.addEventListener("click", () => openProductDetail(product.id));
    bentoGrid.appendChild(card);
  });
}

// Populate and open Product Detail screen
function openProductDetail(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  currentProduct = product;

  document.getElementById("detailBreadcrumb").textContent = `Catalog / ${product.name}`;
  document.getElementById("detailCategory").textContent = product.category;
  document.getElementById("detailTitle").textContent = product.name;
  document.getElementById("detailPrice").textContent = product.price;
  document.getElementById("detailDesc").textContent = product.description;

  const detailImage = document.getElementById("detailImage");
  // IMAGE PLACEHOLDER: Displays your image when product.image is provided
  detailImage.innerHTML = product.image
    ? `<img src="${product.image}" alt="${product.name}" />`
    : `<span>${product.imageLabel} Placeholder</span>`;

  document.getElementById("detailSpecs").innerHTML = product.specs
    .map((spec) => `<li>${spec}</li>`)
    .join("");

  document.getElementById("detailThumbs").innerHTML = product.highlights
    .map((tag) => `<div class="thumb-chip">${tag}</div>`)
    .join("");

  switchView("detail");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// Event Listeners
document.getElementById("logoBtn").addEventListener("click", () => switchView("home"));
document.getElementById("seeMoreBtn").addEventListener("click", () => switchView("catalog"));

document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll("[data-back]").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.back));
});

document.querySelectorAll(".fan-card").forEach((card) => {
  card.addEventListener("click", () => openProductDetail(card.dataset.productId));
});

searchInput.addEventListener("input", (e) => {
  const val = e.target.value;
  renderCatalog(val);
  if (val.trim() && currentView !== "catalog") {
    switchView("catalog");
  }
});

document.getElementById("addToCartBtn").addEventListener("click", () => {
  cartCount += 1;
  cartCountEl.textContent = cartCount;
  showToast(`Added ${currentProduct.name} to cart`);
});

document.getElementById("buyNowBtn").addEventListener("click", () => {
  showToast(`Checkout preview for ${currentProduct.name}`);
});

document.getElementById("cartBtn").addEventListener("click", () => {
  showToast(`You have ${cartCount} item${cartCount === 1 ? "" : "s"} in your cart`);
});

// Initial render
renderCatalog();