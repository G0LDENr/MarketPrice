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