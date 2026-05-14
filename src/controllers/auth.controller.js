// CONTROLLERS/AUTH.CONTROLLER.JS --> CONTROLA LA LÓGICA DE AUTENTICACIÓN

import { hashPassword } from "../utils/hash.js";

// --> OBTENER USUARIO DEL LOCAL STORAGE
const getUser = (username) => {
  const users = JSON.parse(localStorage.getItem("spa_users") || "{}");
  return users[username] || null;
};

// --> GUARDAR USUARIO EN LOCAL STORAGE
const saveUser = (username, hashedPassword) => {
  const users = JSON.parse(localStorage.getItem("spa_users") || "{}");
  users[username] = { username, password: hashedPassword };
  localStorage.setItem("spa_users", JSON.stringify(users));
};

// --> GUARDAR SESIÓN ACTIVA
const saveSession = (username) => {
  localStorage.setItem("spa_session", username);
};

// --> OBTENER SESIÓN ACTIVA
const getSession = () => {
  return localStorage.getItem("spa_session");
};

// --> CERRAR SESIÓN
const clearSession = () => {
  localStorage.removeItem("spa_session");
};

// --> REGISTRAR NUEVO USUARIO
const registerUser = async (username, password) => {
  if (!username || !password) return { ok: false, msg: "Completa todos los campos." };
  if (username.length < 3) return { ok: false, msg: "El username debe tener al menos 3 caracteres." };
  if (password.length < 6) return { ok: false, msg: "La contraseña debe tener al menos 6 caracteres." };

  const existingUser = getUser(username);
  if (existingUser) return { ok: false, msg: "Ese username ya está en uso." };

  const hashed = await hashPassword(password);
  saveUser(username, hashed);
  return { ok: true, msg: "Registro exitoso. Ahora puedes iniciar sesión." };
};

// --> INICIAR SESIÓN
const loginUser = async (username, password) => {
  if (!username || !password) return { ok: false, msg: "Completa todos los campos." };

  const user = getUser(username);
  if (!user) return { ok: false, msg: "Usuario no encontrado." };

  const hashed = await hashPassword(password);
  if (hashed !== user.password) return { ok: false, msg: "Contraseña incorrecta." };

  saveSession(username);
  return { ok: true, msg: "Sesión iniciada.", username };
};

export { registerUser, loginUser, getSession, clearSession };