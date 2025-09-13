// Mostrar/Ocultar contraseña - Función reutilizable
function togglePasswordVisibility(inputId, iconId) {
  const passwordInput = document.getElementById(inputId);
  const toggleIcon = document.getElementById(iconId);

  toggleIcon.addEventListener("click", function () {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    // Cambiar ícono entre ojo y ojo tachado
    this.classList.toggle("fa-eye");
    this.classList.toggle("fa-eye-slash");
  });
}

// Inicializar toggle para ambas contraseñas
document.addEventListener("DOMContentLoaded", function () {
  // Toggle para contraseña principal
  togglePasswordVisibility("password", "togglePassword");
  // Toggle para confirmar contraseña
  togglePasswordVisibility("confirmPassword", "toggleConfirmPassword");

  // Manejar formulario de login (si existe)
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username && password) {
        alert(`¡Bienvenido, ${username}!`);
        window.location.href = "dashboard.html";
      } else {
        alert("Por favor, completa todos los campos.");
      }
    });
  }

  // Manejar formulario de registro (si existe)
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      // Validaciones básicas
      if (!fullName || !email || !password || !confirmPassword) {
        alert("Por favor, completa todos los campos.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden.");
        return;
      }

      if (!email.includes("@")) {
        alert("Por favor, ingresa un correo válido.");
        return;
      }

      // Si todo está bien
      alert(`¡Cuenta creada con éxito, ${fullName}!`);
      window.location.href = "login.html"; // Redirigir al login después de registrar
    });
  }
});
