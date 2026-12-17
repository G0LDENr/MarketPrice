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
{ 
  id: "aceite",      
  nombre: "Aceite",               
  marca: "Lespieds", 
  categoria: "Aceites",  
  imagen: "img/products/Aceite-L.png" 
},
{ 
  id: "aceite_oliva",      
  nombre: "Aceite de Oliva",               
  marca: "TUPIOLE", 
  categoria: "Aceites",  
  imagen: "img/products/Aceite-Oliva-T.png" 
},

  // === DULCES PANADERIA ===
{ 
  id: "pan_molde",      
  nombre: "Pan de Molde",               
  marca: "Ron's", 
  categoria: "Panadería",  
  imagen: "img/products/Pan-Molde-R.png" 
},
{ 
  id: "bizcocho_r",      
  nombre: "Bizcocho",               
  marca: "RECETTE", 
  categoria: "Panadería",  
  imagen: "img/products/Bizcocho-R.png" 
},
{ 
  id: "bizcocho_p",      
  nombre: "Bizcocho",               
  marca: "Pépites", 
  categoria: "Panadería",  
  imagen: "img/products/Bizcocho-P.png" 
},
{ 
  id: "azucar_polvo_s",      
  nombre: "Azúcar en Polvo",               
  marca: "SUSU", 
  categoria: "Dulces",  
  imagen: "img/products/Azucar-Polvo-S.png" 
},
{ 
  id: "chocolatina_c",      
  nombre: "Chocolatina",               
  marca: "CHOCOTTE", 
  categoria: "Dulces",  
  imagen: "img/products/Chocolatina-C.png" 
},

  // === UNTABLES ===
{ 
  id: "crema_cacahuate",      
  nombre: "Crema de Cacahuate",               
  marca: "Peanut Butter", 
  categoria: "Infuciones",  
  imagen: "img/products/Crema-Cacahuete-P.png" 
},

  // === BEBIDAS ===
{ 
  id: "agua_embotellada",      
  nombre: "Agua Embotellada",               
  marca: "FLOTTE", 
  categoria: "Bebidas",  
  imagen: "img/products/Agua-Embotellada.png" 
},
  // === LIMPIEZA E HIGIENE ===
{ 
  id: "papel_higienico_d",      
  nombre: "Papel Higiénico",               
  marca: "Doudou", 
  categoria: "Limpieza",  
  imagen: "img/products/Papel-Higienico-D.png" 
},

  // === INFUCIONES E CONDIMENTOS===
{ 
  id: "cafe_tostado_oscuro_n",      
  nombre: "Café Tostado Oscuro",               
  marca: "NARVALO", 
  categoria: "Infuciones",  
  imagen: "img/products/Cafe-Tostado-Oscuro-N.png" 
},
{ 
  id: "te_negro_p",      
  nombre: "Té Negro",               
  marca: "Tea Palace", 
  categoria: "Infuciones",  
  imagen: "img/products/Te-Negro-P.png" 
},
{ 
  id: "sal_l",      
  nombre: "Sal",               
  marca: "LABA", 
  categoria: "Condimentos",  
  imagen: "img/products/SAL-L.png" 
},

// === CEREALES E LEGUMBRES===
{ 
  id: "cereales_r",      
  nombre: "Cereales",               
  marca: "Racoon", 
  categoria: "Cereales",  
  imagen: "img/products/Cereales-R.png" 
},
{ 
  id: "cereales_c",      
  nombre: "Cereales",               
  marca: "Racoon", 
  categoria: "Cereales",  
  imagen: "img/products/Cereales-C.png" 
},
{ 
  id: "arroz_basmati_l",      
  nombre: "Arroz Basmati",               
  marca: "Lust' Pacru", 
  categoria: "Cereales",  
  imagen: "img/products/Arroz-Basmati-L.png" 
},

];

const CATEGORIAS = [...new Set(DATA_PRODUCTOS.map(p => p.categoria))];