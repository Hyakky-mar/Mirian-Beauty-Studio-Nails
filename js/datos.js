const CONFIG_TIENDA = {
  telefonoWhatsApp: "51915353227",
  correoGmail: "skblezze@gmail.com",
  usuarioTikTok: "@mirianbeauty.studio",
  urlTikTok: "https://www.tiktok.com/@mirianbeauty.studio",
  urlMapa: "https://www.google.com/maps/place/SOLYMAR+PLAZA/@-16.3529646,-71.5672162,17z/data=!3m2!4b1!5s0x914249fb0b90ff73:0x4f4edc637f61606f!4m6!3m5!1s0x914249e48715fa15:0x908f9ddb7f6bf3fe!8m2!3d-16.3529698!4d-71.5646413!16s%2Fg%2F11n10k40r6?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
};

const URL_SHEETS = {
  // Requiere que la hoja "Inventario" esté compartida como "Cualquier persona con el enlace → Lector"
  catalogo: "https://docs.google.com/spreadsheets/d/1ky8Ed2Oe9lzfntW2UP3OEFDrsf-Xie8Y0LIrH6_wKkY/gviz/tq?tqx=out:csv&sheet=Catalogo",
  paquetes: "https://docs.google.com/spreadsheets/d/1ky8Ed2Oe9lzfntW2UP3OEFDrsf-Xie8Y0LIrH6_wKkY/gviz/tq?tqx=out:csv&sheet=Paquetes"
};

// Respaldo local (se reemplaza automáticamente cuando Google Sheets responde bien)
let CATALOGO_ITEMS = [
  {
    id: "una-1",
    categoria: "unas",
    subcategoria: "Acrílicas",
    nombre: "Uñas Acrílicas Rose Gold",
    descripcion: "Elegancia y brillo duradero con acabado perlado.",
    precio: 50,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80"
  },
  {
    id: "una-2",
    categoria: "unas",
    subcategoria: "Semipermanentes",
    nombre: "Uñas Almendradas French",
    descripcion: "Toque sutil y sofisticado estilo francés clásico.",
    precio: 45,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=500&q=80"
  },
  {
    id: "una-3",
    categoria: "unas",
    subcategoria: "Nail Art",
    nombre: "Nail Art Floral",
    descripcion: "Detalles florales delicados pintados a mano.",
    precio: 60,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&q=80"
  },
  {
    id: "una-4",
    categoria: "unas",
    subcategoria: "Semipermanentes",
    nombre: "Uñas Gel Velvet",
    descripcion: "Efecto aterciopelado en tonos nude y palo rosa.",
    precio: 55,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=500&q=80"
  },
  {
    id: "maq-f1",
    categoria: "maquillaje-formal",
    subcategoria: "Social",
    nombre: "Glamour de Noche",
    descripcion: "Acabado satinado de larga duración para eventos.",
    precio: 90,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&q=80"
  },
  {
    id: "maq-f2",
    categoria: "maquillaje-formal",
    subcategoria: "Natural",
    nombre: "Social Radiante",
    descripcion: "Piel luminosa y mirada definida con tonos cálidos.",
    precio: 80,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80"
  },
  {
    id: "maq-f3",
    categoria: "maquillaje-formal",
    subcategoria: "Novias",
    nombre: "Novia Clásica",
    descripcion: "Maquillaje blindado resistente a lágrimas y fotos.",
    precio: 150,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&q=80"
  },
  {
    id: "maq-d1",
    categoria: "maquillaje-danzas",
    subcategoria: "Tinkus",
    nombre: "Tinkus Tradicional",
    descripcion: "Resistente al sudor, pedrería y colores vibrantes.",
    precio: 70,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1526045478516-99145907023c?w=500&q=80"
  },
  {
    id: "maq-d2",
    categoria: "maquillaje-danzas",
    subcategoria: "Caporal",
    nombre: "Caporales Festivo",
    descripcion: "Destellos intensos y delineado gráfico de alto impacto.",
    precio: 75,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=500&q=80"
  },
  {
    id: "maq-d3",
    categoria: "maquillaje-danzas",
    subcategoria: "Marinera",
    nombre: "Marinera Elegante",
    descripcion: "Mirada expresiva y labios rojos de fijación extrema.",
    precio: 70,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=500&q=80"
  },
  {
    id: "ropa-1",
    categoria: "ropa",
    subcategoria: "Vestidos",
    nombre: "Vestido Gala Rosa",
    descripcion: "Diseño exclusivo de noche en tela fluida. Tallas S y M.",
    precio: 140,
    stock: 3,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80"
  },
  {
    id: "ropa-2",
    categoria: "ropa",
    subcategoria: "Conjuntos",
    nombre: "Conjunto Casual Chic",
    descripcion: "Blazer y pantalón sastre en tono crema. Talla M.",
    precio: 110,
    stock: 2,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80"
  },
  {
    id: "ropa-3",
    categoria: "ropa",
    subcategoria: "Blusas",
    nombre: "Blusa Satinada Champagne",
    descripcion: "Cuello drapeado ideal para eventos o salidas.",
    precio: 65,
    stock: 0,
    soloArequipa: false,
    imagen: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500&q=80"
  }
];

let PAQUETES_ESPECIALES = [
  {
    id: "pkg-matrimonio",
    nombre: "Paquete Matrimonio",
    detalle: "Peinado + Uñas + Maquillaje de Novia",
    precio: 250,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80"
  },
  {
    id: "pkg-quinceanera",
    nombre: "Paquete Quinceañera",
    detalle: "Peinado + Uñas + Maquillaje de Gala",
    precio: 180,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80"
  },
  {
    id: "pkg-fiesta",
    nombre: "Paquete Fiesta",
    detalle: "Peinado express + Maquillaje de noche",
    precio: 120,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80"
  },
  {
    id: "pkg-danzas",
    nombre: "Paquete Danzas",
    detalle: "Peinado tradicional + Maquillaje para danza",
    precio: 110,
    soloArequipa: true,
    imagen: "https://images.unsplash.com/photo-1526045478516-99145907023c?w=400&q=80"
  }
];