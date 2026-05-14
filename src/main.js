// SRC/MAIN.JS --> CONTROLA EL ENRUTAMIENTO DE VISTAS

import { authView } from "./views/auth.view.js";
import { homeView } from "./views/home.view.js";
import { initAuthController } from "./controllers/auth.controller.init.js";
import { initHomeController } from "./controllers/home.controller.js";
import { getSession } from "./controllers/auth.controller.js";

// --> CONTENEDOR PRINCIPAL
const app = document.getElementById("app");

// --> RENDERIZAR VISTA DE AUTENTICACIÓN
const renderAuth = () => {
  app.innerHTML = authView();
  initAuthController({ onLogin: renderHome });
};

// --> RENDERIZAR VISTA DE HOME
const renderHome = () => {
  const username = getSession();
  if (!username) {
    renderAuth();
    return;
  }
  app.innerHTML = homeView(username);
  initHomeController({ onLogout: renderAuth });
};

// --> INICIO: VERIFICAR SI HAY SESIÓN ACTIVA
const init = () => {
  const session = getSession();
  if (session) {
    renderHome();
  } else {
    renderAuth();
  }
};

init();