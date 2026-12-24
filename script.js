/**
 * Configuración central del sitio.
 * Edita únicamente estos valores para personalizar el nombre del restaurante,
 * la fecha y hora exacta de apertura, y los datos de contacto.
 * Los campos vacíos se ocultan automáticamente en la página.
 */
const CONFIGURACION = {
  nombreRestaurante: "",
  marcaPorDefecto: "Gran Apertura",
  fechaAperturaISO: "2026-12-26T18:00:00-04:00",
  fechaEtiqueta: "Sábado · 26 de diciembre de 2026",
  fechaCorta: "Sábado 26 de diciembre",
  anio: "2026",
  horarioTexto: "",
  horarioNota: "",
  direccion: "",
  enlaceMapa: "",
  instagramUsuario: "",
  whatsappNumero: "",
  correo: "",
  duracionEventoHoras: 3,
};

function obtenerNombreVisible() {
  return CONFIGURACION.nombreRestaurante.trim() || CONFIGURACION.marcaPorDefecto;
}

function aplicarConfiguracion() {
  const nombre = obtenerNombreVisible();
  const esPersonalizado = Boolean(CONFIGURACION.nombreRestaurante.trim());

  document.title = esPersonalizado
    ? `${nombre} · Gran apertura este sábado`
    : "Gran Apertura · Este sábado";

  document.getElementById("marca-nombre").textContent = nombre;
  document.getElementById("pie-marca").textContent = nombre;
  document.getElementById("etiqueta-fecha").textContent = CONFIGURACION.fechaEtiqueta;
  document.getElementById("tarjeta-fecha").textContent = CONFIGURACION.fechaCorta;
  document.getElementById("tarjeta-anio").textContent = CONFIGURACION.anio;
  document.getElementById("detalle-fecha-texto").textContent = CONFIGURACION.horarioTexto
    ? `${CONFIGURACION.fechaCorta} de ${CONFIGURACION.anio} · ${CONFIGURACION.horarioTexto}.`
    : `${CONFIGURACION.fechaCorta} de ${CONFIGURACION.anio}.`;
  document.getElementById("pie-copyright").textContent = esPersonalizado
    ? `© ${CONFIGURACION.anio} ${nombre} · Todos los derechos reservados.`
    : `© ${CONFIGURACION.anio} · Todos los derechos reservados.`;

  if (CONFIGURACION.horarioTexto.trim()) {
    document.getElementById("tarjeta-horario").hidden = false;
    document.getElementById("valor-horario").textContent = CONFIGURACION.horarioTexto.trim();
    const notaHorario = document.getElementById("nota-horario");
    if (CONFIGURACION.horarioNota.trim()) {
      notaHorario.textContent = CONFIGURACION.horarioNota.trim();
    } else {
      notaHorario.hidden = true;
    }
  }

  if (CONFIGURACION.direccion.trim()) {
    document.getElementById("tarjeta-direccion").hidden = false;
    document.getElementById("valor-direccion").textContent = CONFIGURACION.direccion.trim();
    if (CONFIGURACION.enlaceMapa.trim()) {
      const enlaceMapa = document.getElementById("enlace-mapa");
      enlaceMapa.href = CONFIGURACION.enlaceMapa.trim();
      enlaceMapa.hidden = false;
    }
  }

  const enlacesContacto = document.getElementById("enlaces-contacto");
  const itemsContacto = [];

  if (CONFIGURACION.instagramUsuario.trim()) {
    const usuario = CONFIGURACION.instagramUsuario.trim().replace(/^@/, "");
    itemsContacto.push({
      etiqueta: `Instagram · @${usuario}`,
      href: `https://instagram.com/${encodeURIComponent(usuario)}`,
      externo: true,
    });
  }

  if (CONFIGURACION.whatsappNumero.trim()) {
    const soloDigitos = CONFIGURACION.whatsappNumero.replace(/\D/g, "");
    if (soloDigitos) {
      itemsContacto.push({
        etiqueta: `WhatsApp · ${CONFIGURACION.whatsappNumero.trim()}`,
        href: `https://wa.me/${soloDigitos}`,
        externo: true,
      });
    }
  }

  if (CONFIGURACION.correo.trim()) {
    itemsContacto.push({
      etiqueta: CONFIGURACION.correo.trim(),
      href: `mailto:${CONFIGURACION.correo.trim()}`,
      externo: false,
    });
  }

  if (itemsContacto.length > 0) {
    itemsContacto.forEach((item) => {
      const enlace = document.createElement("a");
      enlace.href = item.href;
      enlace.textContent = item.etiqueta;
      if (item.externo) {
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
      }
      enlacesContacto.appendChild(enlace);
    });
    document.getElementById("tarjeta-contacto").hidden = false;
  }
}

function dosDigitos(valor) {
  return String(valor).padStart(2, "0");
}

function iniciarContador() {
  const fechaObjetivo = new Date(CONFIGURACION.fechaAperturaISO).getTime();
  const nodoContador = document.getElementById("contador");
  const nodoEtiqueta = document.getElementById("etiqueta-contador");
  const nodoAbierto = document.getElementById("mensaje-abierto");
  const nodoDias = document.getElementById("cd-dias");
  const nodoHoras = document.getElementById("cd-horas");
  const nodoMinutos = document.getElementById("cd-minutos");
  const nodoSegundos = document.getElementById("cd-segundos");

  function actualizar() {
    const ahora = Date.now();
    const diferencia = fechaObjetivo - ahora;

    if (Number.isNaN(fechaObjetivo) || diferencia <= 0) {
      nodoContador.hidden = true;
      nodoEtiqueta.hidden = true;
      nodoAbierto.hidden = false;
      return;
    }

    const totalSegundos = Math.floor(diferencia / 1000);
    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    nodoDias.textContent = dosDigitos(dias);
    nodoHoras.textContent = dosDigitos(horas);
    nodoMinutos.textContent = dosDigitos(minutos);
    nodoSegundos.textContent = dosDigitos(segundos);
  }

  actualizar();
  window.setInterval(actualizar, 1000);
}

function formatearFechaICS(fecha) {
  return fecha.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escaparTextoICS(texto) {
  return String(texto)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function descargarRecordatorioCalendario() {
  const inicio = new Date(CONFIGURACION.fechaAperturaISO);
  if (Number.isNaN(inicio.getTime())) {
    mostrarAviso("No se pudo generar el evento de calendario.");
    return;
  }

  const fin = new Date(inicio.getTime() + CONFIGURACION.duracionEventoHoras * 3600 * 1000);
  const nombre = obtenerNombreVisible();
  const titulo = CONFIGURACION.nombreRestaurante.trim()
    ? `Gran apertura · ${nombre}`
    : "Gran apertura del restaurante";
  const descripcion = "Abrimos nuestras puertas este sábado. ¡Te esperamos!";

  const lineas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Apertura Restaurante//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@gran-apertura`,
    `DTSTAMP:${formatearFechaICS(new Date())}`,
    `DTSTART:${formatearFechaICS(inicio)}`,
    `DTEND:${formatearFechaICS(fin)}`,
    `SUMMARY:${escaparTextoICS(titulo)}`,
    `DESCRIPTION:${escaparTextoICS(descripcion)}`,
  ];

  if (CONFIGURACION.direccion.trim()) {
    lineas.push(`LOCATION:${escaparTextoICS(CONFIGURACION.direccion.trim())}`);
  }

  lineas.push("END:VEVENT", "END:VCALENDAR");

  const archivo = new Blob([lineas.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(archivo);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "gran-apertura-sabado.ics";
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);

  mostrarAviso("Recordatorio descargado para tu calendario.");
}

async function compartirPagina() {
  const url = window.location.href;
  const titulo = obtenerNombreVisible();
  const texto = "Abrimos nuestras puertas este sábado. Muy pronto nuestro sitio web oficial.";

  if (navigator.share) {
    try {
      await navigator.share({ title: titulo, text: texto, url });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return;
      }
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    mostrarAviso("Enlace copiado al portapapeles.");
  } catch {
    mostrarAviso("Copia la dirección desde tu navegador para compartir.");
  }
}

let temporizadorAviso = null;
function mostrarAviso(mensaje) {
  const aviso = document.getElementById("aviso");
  aviso.textContent = mensaje;
  aviso.hidden = false;
  if (temporizadorAviso) {
    window.clearTimeout(temporizadorAviso);
  }
  temporizadorAviso = window.setTimeout(() => {
    aviso.hidden = true;
  }, 3200);
}

function configurarCabecera() {
  const cabecera = document.getElementById("cabecera");
  const actualizar = () => {
    cabecera.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  actualizar();
  window.addEventListener("scroll", actualizar, { passive: true });
}

function configurarAnimacionesEntrada() {
  const elementos = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elementos.forEach((el) => observador.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarConfiguracion();
  iniciarContador();
  configurarCabecera();
  configurarAnimacionesEntrada();

  document.getElementById("btn-calendario").addEventListener("click", descargarRecordatorioCalendario);
  document.getElementById("btn-calendario-secundario").addEventListener("click", descargarRecordatorioCalendario);
  document.getElementById("btn-compartir").addEventListener("click", compartirPagina);
});
