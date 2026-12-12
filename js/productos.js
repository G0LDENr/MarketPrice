let filtroCategoriaActual = "todas";
let textoBusqueda = "";

function renderListaProductos() {
  const lista = document.getElementById("lista-productos");
  if (!lista) return;

  const filtrados = DATA_PRODUCTOS.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(textoBusqueda.toLowerCase());
    const coincideCategoria = filtroCategoriaActual === "todas" || p.categoria === filtroCategoriaActual;
    return coincideNombre && coincideCategoria;
  });

  lista.innerHTML = "";

  if (filtrados.length === 0) {
    lista.innerHTML = "<p style='text-align:center; color:#888; margin-top:2rem;'>No se encontraron productos.</p>";
    return;
  }

  filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre)).forEach(p => {
    const li = document.createElement("li");
    li.className = "producto-card";
    li.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}" class="producto-img" onerror="this.src='img/default.png'">
      <div class="producto-info">
        <span class="producto-nombre">${p.nombre}</span>
        <span class="producto-marca">${p.marca}</span>
      </div>
    `;
    lista.appendChild(li);
  });
}

function inicializarProductos() {
  const inputBuscador = document.getElementById("input-buscador");
  const btnFiltro = document.getElementById("btn-abrir-filtro");
  const modalFiltro = document.getElementById("modal-filtro");
  const btnCerrarFiltro = document.getElementById("btn-cerrar-filtro");
  const listaCategorias = document.getElementById("filtro-categorias");

  if (!inputBuscador || !btnFiltro || !modalFiltro) return;

  // Limpiamos eventos anteriores clonando (opcional, pero evita duplicados)
  const newBtnFiltro = btnFiltro.cloneNode(true);
  btnFiltro.parentNode.replaceChild(newBtnFiltro, btnFiltro);

  // 1. Buscador
  inputBuscador.addEventListener("input", (e) => {
    textoBusqueda = e.target.value;
    renderListaProductos();
  });

  // 2. Categorías
  listaCategorias.innerHTML = `<button class="categoria-item ${filtroCategoriaActual === 'todas' ? 'activa' : ''}" data-cat="todas">Todas las categorías</button>`;
  CATEGORIAS.sort().forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `categoria-item ${filtroCategoriaActual === cat ? 'activa' : ''}`;
    btn.dataset.cat = cat;
    btn.textContent = cat;
    listaCategorias.appendChild(btn);
  });

  // 3. Abrir modal
  newBtnFiltro.addEventListener("click", (e) => {
    e.preventDefault();
    modalFiltro.classList.add("activo");
    if (window.lucide) lucide.createIcons();
  });

  // 4. Cerrar modal
  btnCerrarFiltro.addEventListener("click", () => modalFiltro.classList.remove("activo"));
  modalFiltro.addEventListener("click", (e) => {
    if (e.target === modalFiltro) modalFiltro.classList.remove("activo");
  });

  // 5. Seleccionar categoría
  listaCategorias.addEventListener("click", (e) => {
    const btn = e.target.closest(".categoria-item");
    if (!btn) return;

    filtroCategoriaActual = btn.dataset.cat;
    listaCategorias.querySelectorAll(".categoria-item").forEach(b => b.classList.remove("activa"));
    btn.classList.add("activa");

    modalFiltro.classList.remove("activo");
    renderListaProductos();
  });

  // Render inicial
  renderListaProductos();
}