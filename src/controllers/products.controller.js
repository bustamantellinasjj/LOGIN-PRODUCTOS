// CONTROLLERS/PRODUCTS.CONTROLLER.JS --> CONTROLA EL CRUD DE PRODUCTOS

// --> CLAVE DE ALMACENAMIENTO
const STORAGE_KEY = "spa_products";

// --> OBTENER TODOS LOS PRODUCTOS
const getProducts = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
};

// --> GUARDAR LISTA DE PRODUCTOS
const saveProducts = (products) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

// --> GENERAR ID ÚNICO
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

// --> AGREGAR PRODUCTO
const addProduct = (name, price, category, stock) => {
  if (!name || !price) return { ok: false, msg: "Nombre y precio son requeridos." };

  const products = getProducts();
  const newProduct = {
    id: generateId(),
    name: name.trim(),
    price: parseFloat(price),
    category: category.trim() || "General",
    stock: parseInt(stock) || 0,
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  saveProducts(products);
  return { ok: true, msg: "Producto agregado.", product: newProduct };
};

// --> ACTUALIZAR PRODUCTO
const updateProduct = (id, name, price, category, stock) => {
  if (!name || !price) return { ok: false, msg: "Nombre y precio son requeridos." };

  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return { ok: false, msg: "Producto no encontrado." };

  products[index] = {
    ...products[index],
    name: name.trim(),
    price: parseFloat(price),
    category: category.trim() || "General",
    stock: parseInt(stock) || 0,
  };

  saveProducts(products);
  return { ok: true, msg: "Producto actualizado.", product: products[index] };
};

// --> ELIMINAR PRODUCTO
const deleteProduct = (id) => {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return { ok: false, msg: "Producto no encontrado." };
  saveProducts(filtered);
  return { ok: true, msg: "Producto eliminado." };
};

// --> BUSCAR PRODUCTOS
const searchProducts = (query) => {
  const products = getProducts();
  if (!query) return products;
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
};

// --> OBTENER PRODUCTO POR ID
const getProductById = (id) => {
  const products = getProducts();
  return products.find((p) => p.id === id) || null;
};

export { getProducts, addProduct, updateProduct, deleteProduct, searchProducts, getProductById };