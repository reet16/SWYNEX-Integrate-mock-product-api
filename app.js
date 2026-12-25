const DATA_URL = "./data/mock-input.json";
const REQUIRED_FIELDS = ["product_id", "name", "category", "price", "stock"];

const productGrid = document.getElementById("product-grid");
const stateMessage = document.getElementById("state-message");
const statusBadge = document.getElementById("status-badge");
const categoryFilter = document.getElementById("category-filter");

const btnNormal = document.getElementById("btn-normal");
const btnEmpty = document.getElementById("btn-empty");
const btnError = document.getElementById("btn-error");

let allProducts = [];

function showState(type, title, description) {
  productGrid.innerHTML = "";
  stateMessage.hidden = false;
  stateMessage.className = `state-box ${type}`;
  stateMessage.innerHTML = `<h2>${title}</h2><p>${description}</p>`;
}

function clearState() {
  stateMessage.hidden = true;
  stateMessage.innerHTML = "";
}

function updateBadge(text) {
  statusBadge.textContent = text;
}

/**
 * Simulated mock API fetch with artificial delay so the loading state is visible.
 * mode: "normal" | "empty" | "error"
 */
async function mockFetchProducts(mode = "normal") {
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (mode === "error") {
    throw new Error("Simulated HTTP 500: Failed to reach mock product API.");
  }

  if (mode === "empty") {
    return [];
  }

  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: Unable to load ${DATA_URL}`);
  }

  return response.json();
}

function validateRecord(item) {
  return REQUIRED_FIELDS.every((field) => field in item && item[field] !== null && item[field] !== undefined);
}

function populateCategories(products) {
  const categories = [...new Set(products.map((p) => p.category))].sort();
  categoryFilter.innerHTML = `<option value="ALL">All Categories</option>`;
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

function renderProducts(products) {
  productGrid.innerHTML = "";

  if (products.length === 0) {
    showState(
      "empty",
      "No products found",
      "The mock API returned an empty list (0 matching records)."
    );
    updateBadge("0 products");
    return;
  }

  clearState();
  updateBadge(`${products.length} products loaded`);

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";

    let stockClass = "stock";
    let stockText = `In stock: ${product.stock}`;
    if (product.stock === 0) {
      stockClass = "stock out";
      stockText = "Out of stock (0)";
    } else if (product.stock <= 5) {
      stockClass = "stock low";
      stockText = `Low stock: ${product.stock}`;
    }

    card.innerHTML = `
      <span class="card-id">${product.product_id}</span>
      <h3 class="card-title">${product.name}</h3>
      <span class="card-category">${product.category}</span>
      <div class="card-meta">
        <span class="price">₹${product.price}</span>
        <span class="${stockClass}">${stockText}</span>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

async function loadProducts(mode = "normal") {
  updateBadge("Loading...");
  showState("loading", "Loading products...", "Fetching data from mock product API.");

  try {
    const data = await mockFetchProducts(mode);

    if (!Array.isArray(data)) {
      throw new Error("Invalid API payload: expected a JSON array.");
    }

    const validProducts = data.filter(validateRecord);
    const skippedCount = data.length - validProducts.length;

    if (skippedCount > 0) {
      console.warn(`${skippedCount} record(s) skipped due to missing required fields.`);
    }

    allProducts = validProducts;
    populateCategories(allProducts);
    renderProducts(allProducts);
  } catch (error) {
    console.error(error);
    updateBadge("Error");
    showState("error", "Failed to load products", error.message);
  }
}

categoryFilter.addEventListener("change", () => {
  const selected = categoryFilter.value;
  if (selected === "ALL") {
    renderProducts(allProducts);
  } else {
    renderProducts(allProducts.filter((p) => p.category === selected));
  }
});

btnNormal.addEventListener("click", () => loadProducts("normal"));
btnEmpty.addEventListener("click", () => loadProducts("empty"));
btnError.addEventListener("click", () => loadProducts("error"));

// Initial load
loadProducts("normal");