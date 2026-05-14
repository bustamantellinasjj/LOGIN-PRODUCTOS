// VIEWS/AUTH.VIEW.JS --> RETORNA EL HTML DE LA VISTA DE LOGIN Y REGISTRO

const authView = () => {
  return `
    <div class="auth-wrapper">
      <div class="auth-card">

        <div class="auth-brand">
          <i class="fa-solid fa-boxes-stacked brand-icon"></i>
          <h1 class="brand-title">StockHub</h1>
          <p class="brand-sub">Gestión de inventario simplificada</p>
        </div>

        <div class="tab-bar">
          <button class="tab-btn active" data-tab="login">
            <i class="fa-solid fa-right-to-bracket"></i> Ingresar
          </button>
          <button class="tab-btn" data-tab="register">
            <i class="fa-solid fa-user-plus"></i> Registrarse
          </button>
        </div>

        <!-- TAB LOGIN -->
        <div class="tab-content active" id="tab-login">
          <div class="form-group">
            <label class="form-label">
              <i class="fa-solid fa-user"></i> Usuario
            </label>
            <input type="text" id="login-username" class="form-input" placeholder="Tu nombre de usuario" autocomplete="off"/>
          </div>
          <div class="form-group">
            <label class="form-label">
              <i class="fa-solid fa-lock"></i> Contraseña
            </label>
            <div class="input-wrapper">
              <input type="password" id="login-password" class="form-input" placeholder="Tu contraseña"/>
              <button class="toggle-pass" data-target="login-password" type="button">
                <i class="fa-solid fa-eye"></i>
              </button>
            </div>
          </div>
          <div id="login-msg" class="form-msg hidden"></div>
          <button id="btn-login" class="btn-primary">
            <span>Ingresar</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <!-- TAB REGISTER -->
        <div class="tab-content" id="tab-register">
          <div class="form-group">
            <label class="form-label">
              <i class="fa-solid fa-user"></i> Usuario
            </label>
            <input type="text" id="register-username" class="form-input" placeholder="Elige un nombre de usuario" autocomplete="off"/>
          </div>
          <div class="form-group">
            <label class="form-label">
              <i class="fa-solid fa-lock"></i> Contraseña
            </label>
            <div class="input-wrapper">
              <input type="password" id="register-password" class="form-input" placeholder="Mínimo 6 caracteres"/>
              <button class="toggle-pass" data-target="register-password" type="button">
                <i class="fa-solid fa-eye"></i>
              </button>
            </div>
          </div>
          <div id="register-msg" class="form-msg hidden"></div>
          <button id="btn-register" class="btn-primary">
            <span>Crear cuenta</span>
            <i class="fa-solid fa-check"></i>
          </button>
        </div>

      </div>
    </div>
  `;
};

export { authView };