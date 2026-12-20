const NOMBRE_TIENDA = "Mirian Beauty Studio | Nails";

const NOMBRES_CATEGORIAS = {
  "maquillaje-formal": "Maquillaje Formal",
  "maquillaje-danzas": "Maquillaje para Danzas",
  "unas": "Uñas",
  "ropa": "Moda & Ropa"
};

let categoriaActual = null;
let subcategoriaActual = "Todo";

let consultaActual = {
  titulo: "",
  precio: 0,
  detalle: "",
  esPaquete: false
};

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
  const temporizadorSplash = setTimeout(entrarATienda, 2500);

  document.getElementById("btn-ingresar").addEventListener("click", () => {
    clearTimeout(temporizadorSplash);
    entrarATienda();
  });

  document.getElementById("btn-inicio-header").addEventListener("click", irAInicio);

  configurarEnlacesContacto();
  renderizarPaquetes("lista-paquetes-inicio", PAQUETES_ESPECIALES.slice(0, 2));
  renderizarPaquetes("lista-paquetes-completa", PAQUETES_ESPECIALES);

  document.getElementById("input-buscador").addEventListener("input", (e) => {
    filtrarBusquedaGeneral(e.target.value.trim());
  });

  document.querySelectorAll("dialog").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  });

  cargarDatosDesdeSheets();
});

function ocultarTodasLasVistas() {
  document.querySelectorAll(".vista").forEach((v) => v.classList.add("oculto"));
}

function irAInicio() {
  categoriaActual = null;
  subcategoriaActual = "Todo";
  ocultarTodasLasVistas();
  document.getElementById("vista-inicio").classList.remove("oculto");
  document.getElementById("input-buscador").value = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirVistaPaquetes() {
  categoriaActual = null;
  ocultarTodasLasVistas();
  document.getElementById("vista-paquetes").classList.remove("oculto");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirCatalogo(categoriaKey) {
  categoriaActual = categoriaKey;
  subcategoriaActual = "Todo";
  ocultarTodasLasVistas();
  document.getElementById("vista-catalogo").classList.remove("oculto");
  document.getElementById("titulo-catalogo").textContent = NOMBRES_CATEGORIAS[categoriaKey];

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
  contenedorFiltros.innerHTML = "";

  const subcategorias = ["Todo", ...new Set(items.map((i) => i.subcategoria).filter(Boolean))];

  subcategorias.forEach((sub, idx) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = `chip-filtro${idx === 0 ? " activo" : ""}`;
    boton.textContent = sub;
    boton.addEventListener("click", () => aplicarSubfiltro(categoriaKey, sub, boton));
    contenedorFiltros.appendChild(boton);
  });
}

function aplicarSubfiltro(categoriaKey, subcategoria, botonPulsado) {
  subcategoriaActual = subcategoria;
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
              <button type="button" class="btn-mini-rosa" onclick="abrirDetalleItem('${item.id}')">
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

function renderizarPaquetes(contenedorId, listaPaquetes) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = listaPaquetes
    .map((pkg) => {
      const badge = pkg.soloArequipa
        ? `<span class="badge-arequipa">Solo en Arequipa</span>`
        : "";

      return `
        <article class="card-paquete" onclick="abrirConsultaPaquete('${pkg.id}')">
          <img src="${pkg.imagen}" alt="${pkg.nombre}">
          <div class="card-paquete-info">
            <h4>${pkg.nombre}</h4>
            <p>${pkg.detalle}</p>
            ${badge}
          </div>
          <div class="card-paquete-precio">
            <span class="precio-tag">S/ ${pkg.precio}</span>
            <button type="button" class="btn-mini-rosa">Consultar</button>
          </div>
        </article>
      `;
    })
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
    ? `<p class="aviso-cobertura" style="margin-top:8px;">📍 Servicio disponible solo en Arequipa</p>
       <button type="button" class="btn-mapa-inline" onclick="abrirMapa()">📍 Ver ubicación: Solymar Plaza</button>`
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

  const notaArequipa = pkg.soloArequipa
    ? `<p class="aviso-cobertura" style="margin-top:8px;">📍 Peinados y uñas disponibles solo en Arequipa</p>`
    : "";

  document.getElementById("modal-consulta-titulo").textContent = "¿Quiere hacer una consulta?";
  document.getElementById("modal-consulta-cuerpo").innerHTML = `
    <p><strong>${pkg.nombre}</strong> (S/ ${pkg.precio})</p>
    <p>${pkg.detalle}</p>
    ${notaArequipa}
    <button type="button" class="btn-mapa-inline" onclick="abrirMapa()">
      📍 Ver ubicación del local (Solymar Plaza)
    </button>
    <p style="margin-top:10px;">Selecciona cómo deseas enviar tu consulta con el mensaje ya preparado:</p>
  `;

  document.getElementById("modal-consulta").showModal();
}

function configurarEnlacesContacto() {
  const mensajeHola = encodeURIComponent(
    `Hola ${NOMBRE_TIENDA}, quisiera hacer una consulta sobre sus servicios y productos.`
  );

  document.getElementById("link-whatsapp-general").href =
    `https://wa.me/${CONFIG_TIENDA.telefonoWhatsApp}?text=${mensajeHola}`;
  document.getElementById("link-tiktok").href = CONFIG_TIENDA.urlTikTok;
  document.getElementById("texto-tiktok").textContent = CONFIG_TIENDA.usuarioTikTok;
  document.getElementById("texto-correo").textContent = CONFIG_TIENDA.correoGmail;
  document.getElementById("link-google-maps").href = CONFIG_TIENDA.urlMapa;

  document.getElementById("btn-gmail-general").addEventListener("click", () => {
    abrirGmailConMensaje(
      `Consulta general - ${NOMBRE_TIENDA}`,
      "Hola, quisiera más información sobre sus productos y servicios."
    );
  });

  document.getElementById("btn-confirmar-whatsapp").addEventListener("click", () => {
    const texto = `Hola ${NOMBRE_TIENDA}, quisiera consultar disponibilidad por:\n*${consultaActual.titulo}* (S/ ${consultaActual.precio})\nDetalle: ${consultaActual.detalle}\n\n- Fecha tentativa:\n- Distrito (Arequipa):`;
    const urlWs = `https://wa.me/${CONFIG_TIENDA.telefonoWhatsApp}?text=${encodeURIComponent(texto)}`;
    window.open(urlWs, "_blank");
    cerrarModal("modal-consulta");
  });

  document.getElementById("btn-confirmar-gmail").addEventListener("click", () => {
    const asunto = `Consulta sobre ${consultaActual.titulo}`;
    const cuerpo = `Hola ${NOMBRE_TIENDA},\n\nQuisiera consultar disponibilidad y detalles sobre:\n- Servicio/Producto: ${consultaActual.titulo} (S/ ${consultaActual.precio})\n- Incluye: ${consultaActual.detalle}\n\nFecha tentativa:\nLugar / Distrito (Arequipa):`;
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

function abrirMapa() {
  const modalContacto = document.getElementById("modal-contacto");
  const modalConsulta = document.getElementById("modal-consulta");
  if (modalContacto && modalContacto.open) modalContacto.close();
  if (modalConsulta && modalConsulta.open) modalConsulta.close();

  const modalMapa = document.getElementById("modal-mapa");
  const iframe = document.getElementById("iframe-mapa");

  if (!modalMapa) {
    window.open(CONFIG_TIENDA.urlMapa, "_blank", "noopener,noreferrer");
    return;
  }

  if (iframe) {
    iframe.removeAttribute("loading");
    if (!iframe.getAttribute("src")) {
      iframe.src = "https://maps.google.com/maps?q=-16.3529698,-71.5646413&hl=es&z=17&output=embed";
    }
  }
  modalMapa.showModal();
}

function cerrarModal(idModal) {
  document.getElementById(idModal).close();
}

function filtrarBusquedaGeneral(texto) {
  if (!texto) {
    irAInicio();
    return;
  }

  categoriaActual = null;
  ocultarTodasLasVistas();
  document.getElementById("vista-busqueda").classList.remove("oculto");

  const termino = texto.toLowerCase();
  const coincidencias = CATALOGO_ITEMS.filter(
    (item) =>
      (item.nombre || "").toLowerCase().includes(termino) ||
      (item.descripcion || "").toLowerCase().includes(termino) ||
      (item.subcategoria || "").toLowerCase().includes(termino)
  );

  renderizarTarjetasProductos("grid-busqueda", coincidencias);
}

function parsearCSV(texto) {
  texto = texto.replace(/^\uFEFF/, "");
  const filas = [];
  let filaActual = [];
  let celda = "";
  let enComillas = false;

  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    const sig = texto[i + 1];

    if (c === '"') {
      if (enComillas && sig === '"') {
        celda += '"';
        i++;
      } else {
        enComillas = !enComillas;
      }
    } else if (c === "," && !enComillas) {
      filaActual.push(celda.trim());
      celda = "";
    } else if ((c === "\n" || c === "\r") && !enComillas) {
      if (c === "\r" && sig === "\n") i++;
      filaActual.push(celda.trim());
      if (filaActual.some((v) => v !== "")) filas.push(filaActual);
      filaActual = [];
      celda = "";
    } else {
      celda += c;
    }
  }

  if (celda !== "" || filaActual.length > 0) {
    filaActual.push(celda.trim());
    if (filaActual.some((v) => v !== "")) filas.push(filaActual);
  }

  if (filas.length < 2) return [];
  const encabezados = filas[0].map((h) => h.trim());

  return filas.slice(1).map((valores) => {
    const obj = {};
    encabezados.forEach((clave, idx) => {
      obj[clave] = valores[idx] ?? "";
    });
    return obj;
  });
}

function aNumeroPrecio(valor) {
  const limpio = String(valor || "").replace(/[^\d.,]/g, "").replace(",", ".");
  const numero = parseFloat(limpio);
  return Number.isNaN(numero) ? 0 : numero;
}

function esVerdadero(valor) {
  return ["true", "si", "sí", "1", "verdadero"].includes(
    String(valor || "").trim().toLowerCase()
  );
}

function agregarMarcaTiempo(url) {
  const separador = url.includes("?") ? "&" : "?";
  return `${url}${separador}t=${Date.now()}`;
}

async function cargarDatosDesdeSheets() {
  const tieneCatalogo = typeof URL_SHEETS.catalogo === "string" && URL_SHEETS.catalogo.startsWith("https://");
  const tienePaquetes = typeof URL_SHEETS.paquetes === "string" && URL_SHEETS.paquetes.startsWith("https://");

  if (!tieneCatalogo && !tienePaquetes) return;

  try {
    const peticiones = [];

    if (tieneCatalogo) {
      peticiones.push(
        fetch(agregarMarcaTiempo(URL_SHEETS.catalogo), { cache: "no-store" }).then(async (res) => {
          if (!res.ok) {
            console.warn("Error HTTP al leer el catálogo en Google Sheets:", res.status);
            return;
          }
          const texto = await res.text();
          if (texto.trim().startsWith("<")) {
            console.warn("Google Sheets bloqueó el acceso (devolvió HTML). Cambia 'Compartir → Acceso general' a 'Cualquier persona con el enlace → Lector'.");
            return;
          }

          const filasCat = parsearCSV(texto).filter((f) => f.id && f.nombre);
          if (filasCat.length === 0) {
            console.warn("La pestaña Catalogo no devolvió filas válidas.");
            return;
          }

          CATALOGO_ITEMS = filasCat.map((f) => {
            const stockTexto = String(f.stock ?? "").trim();
            const stockNum = stockTexto !== "" ? parseInt(stockTexto, 10) : null;

            return {
              id: f.id,
              categoria: String(f.categoria || "").trim().toLowerCase(),
              subcategoria: f.subcategoria,
              nombre: f.nombre,
              descripcion: f.descripcion,
              precio: aNumeroPrecio(f.precio),
              ...(stockNum !== null && !Number.isNaN(stockNum) ? { stock: stockNum } : {}),
              soloArequipa: esVerdadero(f.soloArequipa),
              imagen: f.imagen
            };
          });
          console.info(`Catálogo actualizado desde Google Sheets (${CATALOGO_ITEMS.length} productos).`);
        })
      );
    }

    if (tienePaquetes) {
      peticiones.push(
        fetch(agregarMarcaTiempo(URL_SHEETS.paquetes), { cache: "no-store" }).then(async (res) => {
          if (!res.ok) {
            console.warn("Error HTTP al leer paquetes en Google Sheets:", res.status);
            return;
          }
          const texto = await res.text();
          if (texto.trim().startsWith("<")) {
            console.warn("Google Sheets bloqueó el acceso a la pestaña Paquetes.");
            return;
          }

          const filasPkg = parsearCSV(texto).filter((f) => f.id && f.nombre);
          if (filasPkg.length === 0) return;

          PAQUETES_ESPECIALES = filasPkg.map((f) => ({
            id: f.id,
            nombre: f.nombre,
            detalle: f.detalle,
            precio: aNumeroPrecio(f.precio),
            soloArequipa: esVerdadero(f.soloArequipa),
            imagen: f.imagen
          }));
          console.info(`Paquetes actualizados desde Google Sheets (${PAQUETES_ESPECIALES.length}).`);
        })
      );
    }

    await Promise.all(peticiones);

    renderizarPaquetes("lista-paquetes-inicio", PAQUETES_ESPECIALES.slice(0, 2));
    renderizarPaquetes("lista-paquetes-completa", PAQUETES_ESPECIALES);

    if (categoriaActual) {
      const itemsCategoria = CATALOGO_ITEMS.filter((i) => i.categoria === categoriaActual);
      renderizarFiltrosSubcategoria(categoriaActual, itemsCategoria);
      const filtrados =
        subcategoriaActual === "Todo"
          ? itemsCategoria
          : itemsCategoria.filter((i) => i.subcategoria === subcategoriaActual);
      renderizarTarjetasProductos("grid-productos", filtrados);
    }

    const textoBuscado = document.getElementById("input-buscador").value.trim();
    if (textoBuscado) {
      filtrarBusquedaGeneral(textoBuscado);
    }
  } catch (error) {
    console.warn("No se pudo conectar con Google Sheets, usando respaldo local:", error);
  }
}
