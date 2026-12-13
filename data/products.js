const DATA_PRODUCTOS = [

  // === PASTAS Y HARINAS ===
  { 
    id: "espagueti_E",      
    nombre: "Espagueti",               
    marca: "Elo", 
    categoria: "Pasta",  
    imagen: "img/products/Espagueti-E.png" 
},
{ 
    id: "harina_f",      
    nombre: "Harina",               
    marca: "Farine", 
    categoria: "Harinas",  
    imagen: "img/products/Harina-F.png" 
},
{ 
    id: "pasta_p",      
    nombre: "Pasta",               
    marca: "PANZATI", 
    categoria: "Pasta",  
    imagen: "img/products/Pasta-P.png" 
},
{ 
    id: "harina_m",      
    nombre: "Harina",               
    marca: "MASTER FLOUR", 
    categoria: "Harinas",  
    imagen: "img/products/Harina-M.png" 
},

  // === LÁCTEOS Y HUEVOS ===
  { 
    id: "leche",      
    nombre: "Leche",               
    marca: "BOURLAIT", 
    categoria: "Lácteos",  
    imagen: "img/products/leche-B.png" 
},
{ 
    id: "leche_x6",      
    nombre: "Leche x 6",               
    marca: "LABOL", 
    categoria: "Lácteos",  
    imagen: "img/products/leche-x6.png" 
},

  // === ACEITES Y SALSAS ===

  // === DESPENSA DULCE ===
{ 
    id: "cafe_tostado_oscuro-n",      
    nombre: "Café Tostado Oscuro",               
    marca: "NARVALO", 
    categoria: "Infuciones",  
    imagen: "img/products/Cafe-Tostado-Oscuro-N.png" 
},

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