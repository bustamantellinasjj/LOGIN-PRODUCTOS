// VIEWS/HOME.VIEW.JS --> RETORNA EL HTML DE LA VISTA PRINCIPAL CON PRODUCTOS

const productCard = (product) => `
  <div class="product-card" data-id="${product.id}">
    <div class="card-header">
      <span class="card-category">
        <i class="fa-solid fa-tag"></i> ${product.category}
      </span>
      <div class="card-actions">
        <button class="action-btn edit-btn" data-id="${product.id}" title="Editar">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="action-btn delete-btn" data-id="${product.id}" title="Eliminar">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
    <div class="card-body">
      <h3 class="card-name">${product.name}</h3>
      <div class="card-meta">
        <span class="card-price">
          <i class="fa-solid fa-dollar-sign"></i>
          ${parseFloat(product.price).toLocaleString("es-CO", { minimumFractionDigits: 2 })}
        </span>
        <span class="card-stock ${product.stock === 0 ? "out-of-stock" : ""}">
          <i class="fa-solid fa-cubes"></i> ${product.stock} en stock
        </span>
      </div>
    </div>
  </div>
`;

const emptyState = () => `
  <div class="empty-state">
    <i class="fa-solid fa-box-open empty-icon"></i>
    <p>No hay productos registrados.</p>
    <span>Agrega tu primer producto para comenzar.</span>
  </div>
`;

const homeView = (username) => `
  <div class="home-wrapper">

    <!-- NAVBAR -->
    <nav class="navbar">
      <div class="nav-brand">
        <i class="fa-solid fa-boxes-stacked"></i>
        <span>StockHub</span>
      </div>
      <div class="nav-right">
        <span class="nav-user">
          <i class="fa-solid fa-circle-user"></i> ${username}
        </span>
        <button id="btn-logout" class="btn-logout">
          <i class="fa-solid fa-right-from-bracket"></i> Cerrar sesión
        </button>
      </div>
    </nav>

    <!-- CONTENT -->
    <main class="main-content">

      <!-- TOOLBAR -->
      <div class="toolbar">
        <div class="search-box">
          <i class="fa-solid fa-magnifying-glass search-icon"></i>
          <input type="text" id="search-input" class="search-input" placeholder="Buscar por nombre o categoría..."/>
          <button id="btn-clear-search" class="clear-search hidden">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <button id="btn-add-product" class="btn-add">
          <i class="fa-solid fa-plus"></i>
          <span>Nuevo producto</span>
        </button>
      </div>

      <!-- STATS BAR -->
      <div class="stats-bar" id="stats-bar"></div>

      <!-- GRID DE PRODUCTOS -->
      <div class="products-grid" id="products-grid"></div>

    </main>

  </div>

  <!-- MODAL PRODUCTO -->
  <div class="modal-overlay hidden" id="product-modal">
    <div class="modal">
      <div class="modal-header">
        <h2 id="modal-title"><i class="fa-solid fa-box"></i> Producto</h2>
        <button class="modal-close" id="modal-close">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="product-id"/>
        <div class="form-group">
          <label class="form-label"><i class="fa-solid fa-cube"></i> Nombre</label>
          <input type="text" id="product-name" class="form-input" placeholder="Nombre del producto"/>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label"><i class="fa-solid fa-dollar-sign"></i> Precio</label>
            <input type="number" id="product-price" class="form-input" placeholder="0.00" min="0" step="0.01"/>
          </div>
          <div class="form-group">
            <label class="form-label"><i class="fa-solid fa-cubes"></i> Stock</label>
            <input type="number" id="product-stock" class="form-input" placeholder="0" min="0"/>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label"><i class="fa-solid fa-tag"></i> Categoría</label>
          <input type="text" id="product-category" class="form-input" placeholder="General"/>
        </div>
        <div id="modal-msg" class="form-msg hidden"></div>
        <div class="modal-footer">
          <button id="btn-cancel-modal" class="btn-secondary">
            <i class="fa-solid fa-xmark"></i> Cancelar
          </button>
          <button id="btn-save-product" class="btn-primary">
            <i class="fa-solid fa-floppy-disk"></i> <span>Guardar</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL CONFIRMAR ELIMINAR -->
  <div class="modal-overlay hidden" id="confirm-modal">
    <div class="modal modal-sm">
      <div class="modal-header">
        <h2><i class="fa-solid fa-triangle-exclamation"></i> Confirmar</h2>
        <button class="modal-close" id="confirm-close">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="modal-body">
        <p class="confirm-text">¿Seguro que deseas eliminar este producto? Esta acción no se puede deshacer.</p>
        <div class="modal-footer">
          <button id="btn-cancel-delete" class="btn-secondary">
            <i class="fa-solid fa-xmark"></i> Cancelar
          </button>
          <button id="btn-confirm-delete" class="btn-danger">
            <i class="fa-solid fa-trash"></i> Eliminar
          </button>
        </div>
      </div>
    </div>
  </div>
`;

export { homeView, productCard, emptyState };