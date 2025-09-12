
# 🤝 Guía de Contribución

¡Gracias por querer aportar a este proyecto! 🙌  
Este repositorio busca ser un espacio para **practicar colaborativamente HTML, CSS, JS y GitHub**.  


## 📌 Flujo de trabajo

1. **Fork** este repositorio.  
2. Crea una nueva rama para tus cambios:  
   ```bash
   git checkout -b feature/nueva-pagina
   ```
3. Realiza tus cambios en tu fork (ejemplo: agregar página, mejorar CSS, etc.).
4. Haz commits claros y descriptivos:

   ```bash
   git commit -m "Agregada landing page inicial con hero section"
   ```
5. Haz **push** a tu rama y abre un **Pull Request (PR)**.
6. Espera revisión antes de mezclar los cambios en `main`.

## 📂 Estructura del proyecto

```
📁 project-example-connect
 ├── 📁 assets        # Imágenes, íconos, etc.
 ├── 📁 css           # Estilos globales (style.css)
 ├── 📁 js            # Scripts en JavaScript (script.js)
 ├── 📁 pages         # Páginas secundarias (login.html, register.html, etc.)
 └── index.html       # Landing page principal
```

👉 Reglas:

* Cada nueva página debe ir en la carpeta `pages/`.
* Usa **clases reutilizables** en CSS y respeta variables en `:root`.
* No mezclar HTML, CSS y JS en un mismo archivo (mantener modularidad).


## 🎨 Estilo de código

### HTML

* Usar `<!DOCTYPE html>` y siempre definir `lang="es"`.
* Indentar con **2 espacios**.
* Etiquetas en minúscula.
* Usar nombres de clase en **kebab-case**:

  ```html
  <div class="login-box"></div>
  ```

### CSS

* Variables definidas en `:root`.
* Usar `rem` o `%` en lugar de `px` cuando sea posible.
* Clases descriptivas, no genéricas (`.btn-primary` mejor que `.btn1`).

### JavaScript

* Usar `const` y `let`, nunca `var`.
* Una función = una sola responsabilidad.
* Evitar `alert()` en código final (solo pruebas).
* Los selectores deben ser **claros y consistentes**:

  ```js
  const loginForm = document.getElementById("loginForm");
  ```

## ✅ Qué se puede contribuir

* Nueva **página** (ej: landing, dashboard, registro).
* Mejoras de **estilos CSS** (responsive, animaciones, variables).
* Scripts **JS** para interacción básica (validación, efectos, toggle).
* Documentación (README, guía de instalación, etc.).

## ❌ Qué evitar

* Subir archivos innecesarios (usar `.gitignore`).
* Hacer cambios directos en `main`.
* Usar librerías externas sin discutirlo en un PR primero.
* Dejar código comentado sin uso.

## 📄 Convención de Commits

* `feat:` → Nueva funcionalidad.
* `fix:` → Corrección de errores.
* `style:` → Cambios de formato/estilos (sin afectar lógica).
* `docs:` → Documentación.
* `refactor:` → Reorganización de código (sin cambiar comportamiento).

Ejemplo:

```
feat: agregada página home con hero section
fix: corregido bug en validación de login
```

## 🚀 Próximos pasos sugeridos

1. Crear **landing page** en `index.html`.
2. Completar página de **registro** (`register.html`).
3. Crear un **dashboard** básico para usuarios logueados.
4. Añadir validaciones de formularios con JS.
