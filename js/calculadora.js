const FACTORES = [
  { id: "p-bajo",  factor: 1.05  },
  { id: "p-medio", factor: 1.075 },
  { id: "p-alto",  factor: 1.10  }
];

const redondear5 = (n) => Math.round(n * 20) / 20;

function inicializarCalculadora() {
  // Elementos del DOM
  const btnAbrir = document.getElementById("btn-abrir-modal");
  const modalPrincipal = document.getElementById("modal-productos");
  const btnCerrar = document.getElementById("btn-cerrar-modal");
  
  const btnAbrirFiltro = document.getElementById("btn-abrir-filtro-modal");
  const modalFiltro = document.getElementById("modal-filtro-calculadora");
  const btnCerrarFiltro = document.getElementById("btn-cerrar-filtro-calculadora");
  const listaCategorias = document.getElementById("filtro-categorias-calculadora");
  
  const inputBuscador = document.getElementById("input-buscador-modal");
  const grid = document.getElementById("modal-grid");
  
  const divSeleccionado = document.getElementById("producto-seleccionado");
  const textoVacio = document.getElementById("texto-vacio");
  const inputMercado = document.getElementById("mercado");
  const divResultados = document.getElementById("resultados");

  // Variables de estado para filtros
  let filtroCategoria = "todas";
  let busquedaTexto = "";

  // 1. Función para renderizar los productos en el modal
  function renderProductosModal() {
    grid.innerHTML = "";
    
    const filtrados = DATA_PRODUCTOS.filter(p => {
      const coincideTexto = p.nombre.toLowerCase().includes(busquedaTexto.toLowerCase());
      const coincideCategoria = filtroCategoria === "todas" || p.categoria === filtroCategoria;
      return coincideTexto && coincideCategoria;
    });

    if (filtrados.length === 0) {
      grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; color:#888; margin-top:1rem;'>No se encontraron productos.</p>";
      return;
    }

    filtrados.sort((a,b) => a.nombre.localeCompare(b.nombre)).forEach(p => {
      const div = document.createElement("div");
      div.className = "modal-item";
      div.innerHTML = `
        <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/default.png'">
        <span>${p.nombre}</span>
      `;
      
      // Evento al hacer click en un producto
      div.addEventListener("click", () => {
        textoVacio.hidden = true;
        divSeleccionado.hidden = false;
        
        document.getElementById("calc-imagen").src = p.imagen;
        document.getElementById("calc-imagen").onerror = function() { this.src = 'img/default.png'; };
        document.getElementById("calc-nombre").textContent = p.nombre;
        document.getElementById("calc-marca").textContent = p.marca;
        
        inputMercado.value = "";
        divResultados.hidden = true;
        
        modalPrincipal.classList.remove("activo");
      });

      grid.appendChild(div);
    });
  }

  // 2. Configurar buscador
  inputBuscador.addEventListener("input", (e) => {
    busquedaTexto = e.target.value;
    renderProductosModal();
  });

  // 3. Configurar el modal de filtro (Desde abajo)
  btnAbrirFiltro.addEventListener("click", () => modalFiltro.classList.add("activo"));
  btnCerrarFiltro.addEventListener("click", () => modalFiltro.classList.remove("activo"));
  modalFiltro.addEventListener("click", (e) => {
    if (e.target === modalFiltro) modalFiltro.classList.remove("activo");
  });

  // Llenar las categorías en el modal de abajo
  listaCategorias.innerHTML = `<button class="categoria-item ${filtroCategoria === 'todas' ? 'activa' : ''}" data-cat="todas">Todas las categorías</button>`;
  
  CATEGORIAS.sort().forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `categoria-item ${filtroCategoria === cat ? 'activa' : ''}`;
    btn.dataset.cat = cat;
    btn.textContent = cat;
    listaCategorias.appendChild(btn);
  });

  // Evento al seleccionar una categoría
  listaCategorias.addEventListener("click", (e) => {
    const btn = e.target.closest(".categoria-item");
    if (!btn) return;

    filtroCategoria = btn.dataset.cat;
    
    listaCategorias.querySelectorAll(".categoria-item").forEach(b => b.classList.remove("activa"));
    btn.classList.add("activa");

    modalFiltro.classList.remove("activo"); // Cierra el modal de abajo
    renderProductosModal(); // Actualiza los productos en el modal principal
  });

  // 4. Abrir y cerrar modal principal
  btnAbrir.addEventListener("click", () => {
    modalPrincipal.classList.add("activo");
    renderProductosModal(); // Renderizamos al abrir por si hubo cambios
  });
  btnCerrar.addEventListener("click", () => modalPrincipal.classList.remove("activo"));
  modalPrincipal.addEventListener("click", (e) => {
    if (e.target === modalPrincipal) modalPrincipal.classList.remove("activo");
  });

  // 5. Calcular precios al instante
  inputMercado.addEventListener("input", () => {
    const mercado = parseFloat(inputMercado.value);
    
    if (isNaN(mercado) || mercado <= 0) {
      divResultados.hidden = true;
      return;
    }

    FACTORES.forEach(f => {
      const precio = redondear5(mercado * f.factor);
      const pct = (((precio / mercado) - 1) * 100).toFixed(1);
      document.getElementById(f.id).textContent = `${precio.toFixed(2)} (${pct > 0 ? "+" : ""}${pct}%)`;
    });

    divResultados.hidden = false;
  });
}