async function cargarVista(nombre) {
  const contenedor = document.getElementById("contenedor-vistas");
  try {
    const res = await fetch(`views/${nombre}.html`);
    contenedor.innerHTML = await res.text();

    if (nombre === "calculadora") inicializarCalculadora();
    if (nombre === "productos") inicializarProductos();

    if (window.lucide) lucide.createIcons();

    document.querySelectorAll(".tab").forEach(t => {
      t.classList.toggle("activo", t.dataset.seccion === nombre);
    });

    // Hacemos scroll al tope cada vez que cambiamos de vista
    const main = document.querySelector(".app-main");
    if (main) main.scrollTop = 0;

  } catch (err) {
    contenedor.innerHTML = `<p>Error al cargar la vista: ${nombre}</p>`;
    console.error(err);
  }
}

// Navegación
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    cargarVista(tab.dataset.seccion);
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
const barraInferior = document.querySelector('.barra-inferior');
document.addEventListener('focusin', (e) => {
  if (e.target.tagName === 'INPUT') barraInferior.style.display = 'none';
});
document.addEventListener('focusout', (e) => {
  if (e.target.tagName === 'INPUT') barraInferior.style.display = 'flex';
});

// ==========================================
// PULL TO REFRESH (Deslizar hacia abajo)
// ==========================================
let touchStartY = 0;
let touchEndY = 0;
const mainContainer = document.querySelector('.app-main');
const ptrIndicator = document.getElementById('ptr-indicator');

if (mainContainer && ptrIndicator) {
  mainContainer.addEventListener('touchstart', (e) => {
    if (mainContainer.scrollTop === 0) {
      touchStartY = e.changedTouches[0].screenY;
    }
  }, { passive: true });

  mainContainer.addEventListener('touchmove', (e) => {
    if (mainContainer.scrollTop === 0 && touchStartY > 0) {
      touchEndY = e.changedTouches[0].screenY;
      const distancia = touchEndY - touchStartY;
      
      if (distancia > 60) {
        ptrIndicator.classList.add('visible');
        ptrIndicator.querySelector('i').style.transform = `rotate(${distancia}deg)`;
      }
    }
  }, { passive: true });

  mainContainer.addEventListener('touchend', () => {
    if (mainContainer.scrollTop === 0 && touchStartY > 0) {
      const distancia = touchEndY - touchStartY;
      
      if (distancia > 80) {
        ptrIndicator.classList.add('girando');
        setTimeout(() => {
          window.location.reload();
        }, 500);
      } else {
        ptrIndicator.classList.remove('visible');
        ptrIndicator.querySelector('i').style.transform = `rotate(0deg)`;
      }
    }
    touchStartY = 0;
    touchEndY = 0;
  });
}

// ==========================================
// SPLASH Y ARRANQUE (Solo primera vez)
// ==========================================
window.addEventListener("load", () => {
  
  // Verificamos si el splash ya se mostró en esta sesión
  const yaCargo = sessionStorage.getItem("splashMostrado");

  if (yaCargo) {
    // SI YA CARGÓ: Ocultamos el splash de inmediato y mostramos la app
    const splash = document.getElementById("splash");
    const app = document.getElementById("app");
    
    if (splash) splash.remove(); // Quitamos el splash del DOM
    if (app) app.classList.remove("app-oculta");
    
    // Cargamos la vista de productos de inmediato
    cargarVista("productos");
    
  } else {
    // SI ES LA PRIMERA VEZ: Mostramos el splash 5 segundos
    setTimeout(async () => {
      const splash = document.getElementById("splash");
      const app = document.getElementById("app");
      
      if (splash) {
        splash.classList.add("oculto");
        setTimeout(() => splash.remove(), 600);
      }
      if (app) app.classList.remove("app-oculta");

      // Guardamos en memoria que el splash ya se mostró
      sessionStorage.setItem("splashMostrado", "true");

      // Cargamos la vista inicial
      await cargarVista("productos");
    }, 5000);
  }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}