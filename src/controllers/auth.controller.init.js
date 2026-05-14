// CONTROLLERS/AUTH.CONTROLLER.INIT.JS --> INICIALIZA LOS EVENTOS DE LA VISTA DE AUTH

import { loginUser, registerUser } from "./auth.controller.js";

// --> MOSTRAR MENSAJE EN EL FORMULARIO
const showMsg = (id, msg, isError = true) => {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.className = `form-msg ${isError ? "msg-error" : "msg-success"}`;
};

// --> CONTROLAR TABS
const initTabs = () => {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;

      tabBtns.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(`tab-${target}`).classList.add("active");
    });
  });
};

// --> CONTROLAR TOGGLE DE CONTRASEÑA
const initPasswordToggles = () => {
  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const input = document.getElementById(targetId);
      const icon = btn.querySelector("i");

      const ES_OCULTA = input.type === "password";
      input.type = ES_OCULTA ? "text" : "password";
      icon.className = ES_OCULTA ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
    });
  });
};

// --> INICIALIZAR CONTROLADOR DE AUTH
const initAuthController = ({ onLogin }) => {
  initTabs();
  initPasswordToggles();

  // --> EVENTO LOGIN
  const btnLogin = document.getElementById("btn-login");
  btnLogin.addEventListener("click", async () => {
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    btnLogin.disabled = true;
    btnLogin.querySelector("span").textContent = "Verificando...";

    const result = await loginUser(username, password);

    if (result.ok) {
      showMsg("login-msg", result.msg, false);
      setTimeout(() => onLogin(), 600);
    } else {
      showMsg("login-msg", result.msg, true);
      btnLogin.disabled = false;
      btnLogin.querySelector("span").textContent = "Ingresar";
    }
  });

  // --> ENTER EN LOGIN
  document.getElementById("login-password").addEventListener("keydown", (e) => {
    if (e.key === "Enter") btnLogin.click();
  });

  // --> EVENTO REGISTER
  const btnRegister = document.getElementById("btn-register");
  btnRegister.addEventListener("click", async () => {
    const username = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;

    btnRegister.disabled = true;
    btnRegister.querySelector("span").textContent = "Creando cuenta...";

    const result = await registerUser(username, password);

    showMsg("register-msg", result.msg, !result.ok);

    if (result.ok) {
      setTimeout(() => {
        document.querySelector('[data-tab="login"]').click();
        document.getElementById("login-username").value = username;
        document.getElementById("login-password").value = "";
      }, 800);
    }

    btnRegister.disabled = false;
    btnRegister.querySelector("span").textContent = "Crear cuenta";
  });

  // --> ENTER EN REGISTER
  document.getElementById("register-password").addEventListener("keydown", (e) => {
    if (e.key === "Enter") btnRegister.click();
  });
};

export { initAuthController };