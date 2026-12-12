const DATA_PRODUCTOS = [

  // === PASTAS Y HARINAS ===
{ 
    id: "leche",      
    nombre: "Leche",               
    marca: "BOURLAIT", 
    categoria: "Lácteos",  
    imagen: "img/products/leche-B.png" 
},

  // === LÁCTEOS Y HUEVOS ===

  // === ACEITES Y SALSAS ===


  // === DESPENSA DULCE ===

  // === PANADERÍA Y BÁSICOS ===

  // === BEBIDAS ===

  // === LIMPIEZA E HIGIENE ===

];

const CATEGORIAS = [...new Set(DATA_PRODUCTOS.map(p => p.categoria))];