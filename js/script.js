// Mostrar/Ocultar contraseña
document.addEventListener("DOMContentLoaded", function () {
  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");

  togglePassword.addEventListener("click", function () {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    // Cambiar ícono
    this.classList.toggle("fa-eye");
    this.classList.toggle("fa-eye-slash");
  });

  // Simulación de login (sin backend)
  const form = document.getElementById("loginForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Simulación simple: si ambos campos tienen algo, redirige
    if (username && password) {
      alert(`¡Bienvenido, ${username}!`);
      window.location.href = "dashboard.html"; // Redirige al dashboard
    } else {
      alert("Por favor, completa todos los campos.");
    }
  });
});