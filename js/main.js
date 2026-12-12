async function cargarVista(nombre) {
  const contenedor = document.getElementById("contenedor-vistas");
  try {
    const res = await fetch(`views/${nombre}.html`);
    contenedor.innerHTML = await res.text();

    if (nombre === "calculadora") {
      inicializarCalculadora();
    }
    if (nombre === "productos") {
      inicializarProductos();
    }

    if (window.lucide) lucide.createIcons();

    document.querySelectorAll(".tab").forEach(t => {
      t.classList.toggle("activo", t.dataset.seccion === nombre);
    });
  } catch (err) {
    contenedor.innerHTML = `<p>Error al cargar la vista: ${nombre}</p>`;
    console.error(err);
  }
}

// Navegación
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    cargarVista(tab.dataset.seccion);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll(".menu-item").forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    cargarVista(item.dataset.seccion);
    cerrarMenu();
  });
});

// --- SOLUCIÓN AL TECLADO ---
// Cuando un input se enfoca, ocultamos la barra inferior para que no se monte encima del teclado.
const barraInferior = document.querySelector('.barra-inferior');
document.addEventListener('focusin', (e) => {
  if (e.target.tagName === 'INPUT') {
    barraInferior.style.display = 'none';
  }
});
document.addEventListener('focusout', (e) => {
  if (e.target.tagName === 'INPUT') {
    barraInferior.style.display = 'flex';
  }
});

// Splash y arranque
window.addEventListener("load", () => {
  setTimeout(async () => {
    const splash = document.getElementById("splash");
    const app = document.getElementById("app");
    if (splash) {
      splash.classList.add("oculto");
      setTimeout(() => splash.remove(), 600);
    }
    if (app) app.classList.remove("app-oculta");

    await cargarVista("productos");
  }, 5000);
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}