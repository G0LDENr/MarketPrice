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
{ 
    id: "agua_embotellada",      
    nombre: "Agua Embotellada",               
    marca: "FLOTTE", 
    categoria: "Bebidas",  
    imagen: "img/products/Agua-Embotellada.png" 
},
  // === LIMPIEZA E HIGIENE ===

];

const CATEGORIAS = [...new Set(DATA_PRODUCTOS.map(p => p.categoria))];