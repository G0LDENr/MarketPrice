// ====== DATOS ======
const FACTORES = [
  { id: "p-bajo",  factor: 1.05  },
  { id: "p-medio", factor: 1.075 },
  { id: "p-alto",  factor: 1.10  }
];

const redondear5 = (n) => Math.round(n * 20) / 20;
const select = document.getElementById("producto");
const inputMercado = document.getElementById("mercado");

// ====== CARGAR SELECTOR ======
function cargarProductos() {
  CATEGORIAS.sort().forEach(cat => {
    const group = document.createElement("optgroup");
    group.label = cat;
    DATA_PRODUCTOS
      .filter(p => p.categoria === cat)
      .sort((a, b) => a.nombre.localeCompare(b.nombre))
      .forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.nombre;
        opt.dataset.mercado = p.mercado;
        group.appendChild(opt);
      });
    select.appendChild(group);
  });
}
cargarProductos();

// ====== LISTA DE PRODUCTOS ======
function renderListaProductos() {
  const lista = document.getElementById("lista-productos");
  lista.innerHTML = "";
  [...DATA_PRODUCTOS]
    .sort((a, b) => a.nombre.localeCompare(b.nombre))
    .forEach(p => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${p.nombre}</span><strong>${p.mercado.toFixed(2)} €</strong>`;
      lista.appendChild(li);
    });
}
renderListaProductos();

// ====== AUTOCOMPLETAR PRECIO ======
select.addEventListener("change", () => {
  const opt = select.selectedOptions[0];
  if (opt && opt.dataset.mercado) inputMercado.value = opt.dataset.mercado;
});

// ====== CALCULAR ======
document.getElementById("calcular").addEventListener("click", () => {
  const mercado = parseFloat(inputMercado.value);
  if (isNaN(mercado) || mercado <= 0) {
    alert("Escribe un precio de mercado válido");
    return;
  }
  FACTORES.forEach(f => {
    const precio = redondear5(mercado * f.factor);
    const pct = (((precio / mercado) - 1) * 100).toFixed(1);
    document.getElementById(f.id).textContent =
      `${precio.toFixed(2)} € (${pct > 0 ? "+" : ""}${pct}%)`;
  });
  document.getElementById("resultados").hidden = false;

  const opt = select.selectedOptions[0];
  const nombre = opt && opt.value ? opt.textContent : "Producto manual";
  guardarHistorial(nombre, mercado);

  select.value = "";
  inputMercado.value = "";
});

// ====== HISTORIAL ======
function guardarHistorial(nombre, mercado) {
  const historial = JSON.parse(localStorage.getItem("historial") || "[]");
  historial.unshift({ nombre, mercado, fecha: Date.now() });
  localStorage.setItem("historial", JSON.stringify(historial.slice(0, 30)));
  renderHistorial();
}
function renderHistorial() {
  const lista = document.getElementById("lista-historial");
  const historial = JSON.parse(localStorage.getItem("historial") || "[]");
  lista.innerHTML = "";
  historial.forEach(h => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${h.nombre}</span><strong>${h.mercado.toFixed(2)} €</strong>`;
    lista.appendChild(li);
  });
}
document.getElementById("borrar-historial").addEventListener("click", () => {
  if (confirm("¿Borrar todo el historial?")) {
    localStorage.removeItem("historial");
    renderHistorial();
  }
});
renderHistorial();

// ====== MENÚ LATERAL ======
const btnMenu = document.getElementById("btn-menu");
const btnCerrar = document.getElementById("cerrar-menu");
const menuLateral = document.getElementById("menu-lateral");
const overlay = document.getElementById("overlay");

function abrirMenu() {
  menuLateral.classList.add("abierto");
  overlay.classList.add("activo");
}
function cerrarMenu() {
  menuLateral.classList.remove("abierto");
  overlay.classList.remove("activo");
}
btnMenu.addEventListener("click", abrirMenu);
btnCerrar.addEventListener("click", cerrarMenu);
overlay.addEventListener("click", cerrarMenu);

document.querySelectorAll(".menu-item").forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarSeccion(item.dataset.seccion);
    cerrarMenu();
  });
});

// ====== NAVEGACIÓN ENTRE SECCIONES ======
function mostrarSeccion(nombre) {
  document.querySelectorAll(".seccion").forEach(s => s.classList.remove("activa"));
  const target = document.getElementById("seccion-" + nombre);
  if (target) target.classList.add("activa");

  document.querySelectorAll(".tab").forEach(t => {
    t.classList.toggle("activo", t.dataset.seccion === nombre);
  });

  // El historial solo se ve en Calculadora
  const historial = document.querySelector(".historial");
  if (historial) historial.style.display = (nombre === "calculadora") ? "" : "none";
}

// ====== BARRA INFERIOR ======
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    mostrarSeccion(tab.dataset.seccion);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Sección inicial
mostrarSeccion("productos");

// ====== ICONOS LUCIDE ======
if (window.lucide) {
  lucide.createIcons();
}

// ====== SERVICE WORKER ======
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

// ====== SPLASH ======
window.addEventListener("load", () => {
  setTimeout(() => {
    const splash = document.getElementById("splash");
    const app = document.getElementById("app");
    if (splash) {
      splash.classList.add("oculto");
      setTimeout(() => splash.remove(), 600);
    }
    if (app) app.classList.remove("app-oculta");
  }, 5000);
});