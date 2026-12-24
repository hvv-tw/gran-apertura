# Sitio temporal · Gran Apertura

Página estática en español pensada para publicarse en **GitHub Pages** mientras se termina el sitio web oficial del restaurante.

## Personalización rápida

Abre [`script.js`](./script.js) y edita el objeto `CONFIGURACION` al inicio del archivo:

- `nombreRestaurante`: nombre del restaurante.
- `fechaAperturaISO`: fecha y hora exacta de apertura (formato ISO 8601).
- `fechaEtiqueta` / `fechaCorta` / `anio`: textos visibles de la fecha.
- `horarioTexto` / `horarioNota`: horario de apertura (opcional; se oculta si está vacío).
- `direccion` / `enlaceMapa`: ubicación del local y enlace a mapas (opcional).
- `instagramUsuario` / `whatsappNumero` / `correo`: medios de contacto (opcional).

## Publicación en GitHub Pages

1. Sube estos archivos a un repositorio de GitHub.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda los cambios y espera unos momentos a que aparezca la URL pública.
