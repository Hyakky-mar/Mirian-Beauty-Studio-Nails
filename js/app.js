const NOMBRES_CATEGORIAS = {
  "maquillaje-formal": "Maquillaje Formal",
  "maquillaje-danzas": "Maquillaje para Danzas",
  "unas": "Uñas",
  "ropa": "Moda & Ropa"
};

let consultaActual = {
  titulo: "",
  precio: 0,
  detalle: "",
  esPaquete: false
};

// =========================================
// 1. TRANSICIÓN AUTOMÁTICA DE BIENVENIDA
// =========================================
function entrarATienda() {
  const splash = document.getElementById("pantalla-bienvenida");
  const app = document.getElementById("app-principal");
  const btnContacto = document.getElementById("btn-contacto-flotante");

  splash.style.opacity = "0";
  setTimeout(() => {
    splash.classList.add("oculto");
    app.classList.remove("oculto");
    btnContacto.classList.remove("oculto");
  }, 450);
}

window.addEventListener("DOMContentLoaded", () => {
  // Pasa automáticamente a la tienda tras 2.5 segundos
  const temporizadorSplash = setTimeout(entrarATienda, 2500);

  // También permite entrar al instante pulsando "Ingresar"
  document.getElementById("btn-ingresar").addEventListener("click", () => {
    clearTimeout(temporizadorSplash);
    entrarATienda();
  });

  // Inicializar datos de contacto y paquetes en Inicio
  configurarEnlacesContacto();
  renderizarPaquetes("lista-paquetes-inicio", PAQUETES_ESPECIALES.slice(0, 2));
  renderizarPaquetes("lista-paquetes-completa", PAQUETES_ESPECIALES);

  // Buscador en tiempo real
  document.getElementById("input-buscador").addEventListener("input", (e) => {
    filtrarBusquedaGeneral(e.target.value.trim());
  });
});

// =========================================
// 2. NAVEGACIÓN ENTRE VISTAS
// =========================================
function ocultarTodasLasVistas() {
  document.querySelectorAll(".vista").forEach((v) => v.classList.add("oculto"));
}

function irAInicio() {
  ocultarTodasLasVistas();
  document.getElementById("vista-inicio").classList.remove("oculto");
  document.getElementById("input-buscador").value = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirVistaPaquetes() {
  ocultarTodasLasVistas();
  document.getElementById("vista-paquetes").classList.remove("oculto");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================
// 3. CATÁLOGO POR SECCIÓN Y FILTROS
// =========================================
function abrirCatalogo(categoriaKey) {
  ocultarTodasLasVistas();
  document.getElementById("vista-catalogo").classList.remove("oculto");
  document.getElementById("titulo-catalogo").textContent = NOMBRES_CATEGORIAS[categoriaKey];

  // Mostrar aviso exclusivo de Arequipa en Uñas
  const bannerArequipa = document.getElementById("banner-arequipa-catalogo");
  if (categoriaKey === "unas") {
    bannerArequipa.classList.remove("oculto");
  } else {
    bannerArequipa.classList.add("oculto");
  }

  const itemsCategoria = CATALOGO_ITEMS.filter((item) => item.categoria === categoriaKey);
  renderizarFiltrosSubcategoria(categoriaKey, itemsCategoria);
  renderizarTarjetasProductos("grid-productos", itemsCategoria);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderizarFiltrosSubcategoria(categoriaKey, items) {
  const contenedorFiltros = document.getElementById("filtros-subcategoria");
  const subcategorias = ["Todo", ...new Set(items.map((i) => i.subcategoria))];

  contenedorFiltros.innerHTML = subcategorias
    .map(
      (sub, idx) => `
      <button class="chip-filtro ${idx === 0 ? "activo" : ""}"
              onclick="aplicarSubfiltro('${categoriaKey}', '${sub}', this)">
        ${sub}
      </button>`
    )
    .join("");
}

function aplicarSubfiltro(categoriaKey, subcategoria, botonPulsado) {
  document.querySelectorAll(".chip-filtro").forEach((b) => b.classList.remove("activo"));
  botonPulsado.classList.add("activo");

  const filtrados = CATALOGO_ITEMS.filter(
    (item) =>
      item.categoria === categoriaKey &&
      (subcategoria === "Todo" || item.subcategoria === subcategoria)
  );
  renderizarTarjetasProductos("grid-productos", filtrados);
}

function renderizarTarjetasProductos(contenedorId, lista) {
  const contenedor = document.getElementById(contenedorId);

  if (lista.length === 0) {
    contenedor.innerHTML = `<p style="grid-column: 1/-1; text-align:center;">No se encontraron resultados.</p>`;
    return;
  }

  contenedor.innerHTML = lista
    .map((item) => {
      let stockHtml = "";
      if (typeof item.stock === "number") {
        stockHtml =
          item.stock > 0
            ? `<span class="stock-badge">En stock: ${item.stock} disp.</span>`
            : `<span class="stock-badge agotado">Agotado por el momento</span>`;
      }

      return `
        <article class="card-producto">
          <img src="${item.imagen}" alt="${item.nombre}">
          <div class="card-producto-body">
            <h4>${item.nombre}</h4>
            <p>${item.descripcion}</p>
            ${stockHtml}
            <div class="card-producto-footer">
              <button class="btn-mini-rosa" onclick="abrirDetalleItem('${item.id}')">
                Ver detalles
              </button>
              <span class="precio-tag">S/ ${item.precio}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// =========================================
// 4. RENDERIZADO DE PAQUETES Y CONSULTA
// =========================================
function renderizarPaquetes(contenedorId, listaPaquetes) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = listaPaquetes
    .map(
      (pkg) => `
      <article class="card-paquete" onclick="abrirConsultaPaquete('${pkg.id}')">
        <img src="${pkg.imagen}" alt="${pkg.nombre}">
        <div class="card-paquete-info">
          <h4>${pkg.nombre}</h4>
          <p>${pkg.detalle}</p>
          <span class="badge-arequipa">Solo en Arequipa</span>
        </div>
        <div class="card-paquete-precio">
          <span class="precio-tag">S/ ${pkg.precio}</span>
          <button class="btn-mini-rosa">Consultar</button>
        </div>
      </article>
    `
    )
    .join("");
}

function abrirDetalleItem(itemId) {
  const item = CATALOGO_ITEMS.find((i) => i.id === itemId);
  if (!item) return;

  consultaActual = {
    titulo: item.nombre,
    precio: item.precio,
    detalle: item.descripcion,
    esPaquete: false
  };

  const notaArequipa = item.soloArequipa
    ? `<p class="aviso-cobertura" style="margin-top:8px;">📍 Servicio disponible solo en Arequipa</p>`
    : "";

  document.getElementById("modal-consulta-titulo").textContent = item.nombre;
  document.getElementById("modal-consulta-cuerpo").innerHTML = `
    <p>${item.descripcion}</p>
    <p style="margin-top:8px;"><strong>Precio referencial:</strong> S/ ${item.precio}</p>
    ${notaArequipa}
    <p style="margin-top:10px; font-weight:600;">¿Quieres consultar disponibilidad ahora?</p>
  `;

  document.getElementById("modal-consulta").showModal();
}

function abrirConsultaPaquete(paqueteId) {
  const pkg = PAQUETES_ESPECIALES.find((p) => p.id === paqueteId);
  if (!pkg) return;

  consultaActual = {
    titulo: pkg.nombre,
    precio: pkg.precio,
    detalle: pkg.detalle,
    esPaquete: true
  };

  document.getElementById("modal-consulta-titulo").textContent = "¿Quiere hacer una consulta?";
  document.getElementById("modal-consulta-cuerpo").innerHTML = `
    <p><strong>${pkg.nombre}</strong> (S/ ${pkg.precio})</p>
    <p>${pkg.detalle}</p>
    <p class="aviso-cobertura" style="margin-top:8px;">📍 Peinados y uñas disponibles solo en Arequipa</p>
    <p style="margin-top:8px;">Selecciona cómo deseas enviar tu consulta con el mensaje ya preparado:</p>
  `;

  document.getElementById("modal-consulta").showModal();
}

// =========================================
// 5. ENVÍO PRELLENADO A WHATSAPP Y GMAIL
// =========================================
function configurarEnlacesContacto() {
  const mensajeHola = encodeURIComponent(
    "Hola GLAM & STYLE, quisiera hacer una consulta sobre sus servicios y productos."
  );
  document.getElementById("link-whatsapp-general").href =
    `https://wa.me/${CONFIG_TIENDA.telefonoWhatsApp}?text=${mensajeHola}`;

  document.getElementById("link-tiktok").href = CONFIG_TIENDA.urlTikTok;
  document.getElementById("texto-tiktok").textContent = CONFIG_TIENDA.usuarioTikTok;
  document.getElementById("texto-correo").textContent = CONFIG_TIENDA.correoGmail;

  document.getElementById("btn-gmail-general").addEventListener("click", () => {
    abrirGmailConMensaje(
      "Consulta general - GLAM & STYLE",
      "Hola, quisiera más información sobre sus productos y servicios."
    );
  });

  document.getElementById("btn-confirmar-whatsapp").addEventListener("click", () => {
    const texto = `Hola GLAM & STYLE, quisiera consultar disponibilidad por:\n*${consultaActual.titulo}* (S/ ${consultaActual.precio})\nDetalle: ${consultaActual.detalle}\n\n- Fecha tentativa:\n- Distrito (Arequipa):`;
    const urlWs = `https://wa.me/${CONFIG_TIENDA.telefonoWhatsApp}?text=${encodeURIComponent(texto)}`;
    window.open(urlWs, "_blank");
    cerrarModal("modal-consulta");
  });

  document.getElementById("btn-confirmar-gmail").addEventListener("click", () => {
    const asunto = `Consulta sobre ${consultaActual.titulo}`;
    const cuerpo = `Hola GLAM & STYLE,\n\nQuisiera consultar disponibilidad y detalles sobre:\n- Servicio/Producto: ${consultaActual.titulo} (S/ ${consultaActual.precio})\n- Incluye: ${consultaActual.detalle}\n\nFecha tentativa:\nLugar / Distrito (Arequipa):`;
    abrirGmailConMensaje(asunto, cuerpo);
    cerrarModal("modal-consulta");
  });
}

function abrirGmailConMensaje(asunto, cuerpo) {
  const esMovil = /Android|iPhone|iPad/i.test(navigator.userAgent);
  const su = encodeURIComponent(asunto);
  const bo = encodeURIComponent(cuerpo);

  if (esMovil) {
    window.location.href = `mailto:${CONFIG_TIENDA.correoGmail}?subject=${su}&body=${bo}`;
  } else {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG_TIENDA.correoGmail}&su=${su}&body=${bo}`,
      "_blank"
    );
  }
}

function abrirModalContacto() {
  document.getElementById("modal-contacto").showModal();
}

function cerrarModal(idModal) {
  document.getElementById(idModal).close();
}

// =========================================
// 6. BUSCADOR RÁPIDO
// =========================================
function filtrarBusquedaGeneral(texto) {
  if (!texto) {
    irAInicio();
    return;
  }

  ocultarTodasLasVistas();
  document.getElementById("vista-busqueda").classList.remove("oculto");

  const termino = texto.toLowerCase();
  const coincidencias = CATALOGO_ITEMS.filter(
    (item) =>
      item.nombre.toLowerCase().includes(termino) ||
      item.descripcion.toLowerCase().includes(termino) ||
      item.subcategoria.toLowerCase().includes(termino)
  );

  renderizarTarjetasProductos("grid-busqueda", coincidencias);
}