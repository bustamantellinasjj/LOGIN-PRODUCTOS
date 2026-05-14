// CONTROLLERS/HOME.CONTROLLER.JS --> CONTROLA LA LÓGICA DEL HOME (PRODUCTOS)

import { clearSession } from "./auth.controller.js";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getProductById,
} from "./products.controller.js";
import { productCard, emptyState } from "../views/home.view.js";

// --> ID DEL PRODUCTO A ELIMINAR (estado temporal)
let pendingDeleteId = null;

// --> RENDERIZAR GRID DE PRODUCTOS
const renderGrid = (query = "") => {
  const products = query ? searchProducts(query) : getProducts();
  const grid = document.getElementById("products-grid");

  if (products.length === 0) {
    grid.innerHTML = emptyState();
  } else {
    grid.innerHTML = products.map(productCard).join("");
  }

  renderStats();
  attachCardEvents();
};

// --> RENDERIZAR ESTADÍSTICAS
const renderStats = () => {
  const products = getProducts();
  const statsBar = document.getElementById("stats-bar");

  const totalProductos = products.length;
  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
  const valorTotal = products.reduce((acc, p) => acc + p.price * p.stock, 0);
  const sinStock = products.filter((p) => p.stock === 0).length;

  statsBar.innerHTML = `
    <div class="stat-item">
      <i class="fa-solid fa-boxes-stacked"></i>
      <span><strong>${totalProductos}</strong> productos</span>
    </div>
    <div class="stat-item">
      <i class="fa-solid fa-cubes"></i>
      <span><strong>${totalStock}</strong> unidades totales</span>
    </div>
    <div class="stat-item">
      <i class="fa-solid fa-dollar-sign"></i>
      <span>Valor: <strong>$${valorTotal.toLocaleString("es-CO", { minimumFractionDigits: 2 })}</strong></span>
    </div>
    ${sinStock > 0 ? `<div class="stat-item stat-warning"><i class="fa-solid fa-triangle-exclamation"></i><span><strong>${sinStock}</strong> sin stock</span></div>` : ""}
  `;
};

// --> MOSTRAR MENSAJE EN MODAL
const showModalMsg = (msg, isError = true) => {
  const el = document.getElementById("modal-msg");
  el.textContent = msg;
  el.className = `form-msg ${isError ? "msg-error" : "msg-success"}`;
};

// --> ABRIR MODAL DE PRODUCTO
const openProductModal = (id = null) => {
  const modal = document.getElementById("product-modal");
  const title = document.getElementById("modal-title");
  const btnSave = document.getElementById("btn-save-product");
  const msgEl = document.getElementById("modal-msg");

  msgEl.className = "form-msg hidden";
  document.getElementById("product-id").value = "";
  document.getElementById("product-name").value = "";
  document.getElementById("product-price").value = "";
  document.getElementById("product-stock").value = "";
  document.getElementById("product-category").value = "";

  if (id) {
    const product = getProductById(id);
    if (product) {
      title.innerHTML = `<i class="fa-solid fa-pen"></i> Editar producto`;
      btnSave.querySelector("span").textContent = "Actualizar";
      document.getElementById("product-id").value = product.id;
      document.getElementById("product-name").value = product.name;
      document.getElementById("product-price").value = product.price;
      document.getElementById("product-stock").value = product.stock;
      document.getElementById("product-category").value = product.category;
    }
  } else {
    title.innerHTML = `<i class="fa-solid fa-plus"></i> Nuevo producto`;
    btnSave.querySelector("span").textContent = "Guardar";
  }

  modal.classList.remove("hidden");
  modal.classList.add("modal-visible");
  document.getElementById("product-name").focus();
};

// --> CERRAR MODAL DE PRODUCTO
const closeProductModal = () => {
  const modal = document.getElementById("product-modal");
  modal.classList.remove("modal-visible");
  modal.classList.add("hidden");
};

// --> ABRIR MODAL DE CONFIRMACIÓN
const openConfirmModal = (id) => {
  pendingDeleteId = id;
  const modal = document.getElementById("confirm-modal");
  modal.classList.remove("hidden");
  modal.classList.add("modal-visible");
};

// --> CERRAR MODAL DE CONFIRMACIÓN
const closeConfirmModal = () => {
  pendingDeleteId = null;
  const modal = document.getElementById("confirm-modal");
  modal.classList.remove("modal-visible");
  modal.classList.add("hidden");
};

// --> ADJUNTAR EVENTOS A LAS CARDS
const attachCardEvents = () => {
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProductModal(btn.dataset.id));
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => openConfirmModal(btn.dataset.id));
  });
};

// --> INICIALIZAR HOME
const initHomeController = ({ onLogout }) => {
  const searchQuery = { value: "" };

  renderGrid();

  // --> CERRAR SESIÓN
  document.getElementById("btn-logout").addEventListener("click", () => {
    clearSession();
    onLogout();
  });

  // --> ABRIR MODAL NUEVO PRODUCTO
  document.getElementById("btn-add-product").addEventListener("click", () => {
    openProductModal(null);
  });

  // --> CERRAR MODAL PRODUCTO
  document.getElementById("modal-close").addEventListener("click", closeProductModal);
  document.getElementById("btn-cancel-modal").addEventListener("click", closeProductModal);

  // --> CERRAR MODAL CONFIRMACIÓN
  document.getElementById("confirm-close").addEventListener("click", closeConfirmModal);
  document.getElementById("btn-cancel-delete").addEventListener("click", closeConfirmModal);

  // --> CERRAR AL CLICK EN OVERLAY
  document.getElementById("product-modal").addEventListener("click", (e) => {
    if (e.target === document.getElementById("product-modal")) closeProductModal();
  });
  document.getElementById("confirm-modal").addEventListener("click", (e) => {
    if (e.target === document.getElementById("confirm-modal")) closeConfirmModal();
  });

  // --> GUARDAR PRODUCTO
  document.getElementById("btn-save-product").addEventListener("click", async () => {
    const id = document.getElementById("product-id").value;
    const name = document.getElementById("product-name").value.trim();
    const price = document.getElementById("product-price").value;
    const stock = document.getElementById("product-stock").value;
    const category = document.getElementById("product-category").value.trim();

    let result;
    if (id) {
      result = updateProduct(id, name, price, category, stock);
    } else {
      result = addProduct(name, price, category, stock);
    }

    if (result.ok) {
      showModalMsg(result.msg, false);
      setTimeout(() => {
        closeProductModal();
        renderGrid(searchQuery.value);
      }, 500);
    } else {
      showModalMsg(result.msg, true);
    }
  });

  // --> CONFIRMAR ELIMINACIÓN
  document.getElementById("btn-confirm-delete").addEventListener("click", () => {
    if (!pendingDeleteId) return;
    const result = deleteProduct(pendingDeleteId);
    if (result.ok) {
      closeConfirmModal();
      renderGrid(searchQuery.value);
    }
  });

  // --> BÚSQUEDA EN TIEMPO REAL
  const searchInput = document.getElementById("search-input");
  const clearSearch = document.getElementById("btn-clear-search");

  searchInput.addEventListener("input", () => {
    searchQuery.value = searchInput.value.trim();
    clearSearch.classList.toggle("hidden", searchQuery.value === "");
    renderGrid(searchQuery.value);
  });

  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery.value = "";
    clearSearch.classList.add("hidden");
    renderGrid();
  });

  // --> ESC CIERRA MODALS
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeConfirmModal();
    }
  });
};

export { initHomeController };