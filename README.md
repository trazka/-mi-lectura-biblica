# Mi lectura bíblica

Programa de 364 días. Descarga el ZIP, descomprímelo y abre index.html en tu navegador. Conserva todos los archivos juntos. Los enlaces a JW Library requieren acceso externo.

Para publicar con GitHub Pages, selecciona Settings → Pages → Deploy from a branch → main → / (root) → Save.

El progreso se guarda en cada navegador y dirección web por separado. Al abrir una copia nueva, elige la misma fecha de inicio y marca las lecturas completadas en orden.

## Actualizaciones y uso sin conexión

Abre la página por HTTPS y espera a que aparezca «Disponible sin conexión». Los enlaces externos quedan fuera de la descarga. El ZIP abierto como archivo local no recibe actualizaciones automáticas.

Para cada publicación, ejecuta `node release.mjs 1.3.1` con un número nuevo. Incluye los nuevos recursos en release.mjs. Publica los archivos y sw.js juntos. La app verifica cada descarga antes de activarla.

En Programa de lectura → Ajustes → Configuración puedes buscar actualizaciones o exportar un respaldo JSON. En un dispositivo nuevo puedes importarlo desde la configuración inicial. El archivo incluye la fecha, las marcas y el tema. El almacenamiento depende del navegador. Guarda una copia antes de eliminar la app o los datos del sitio.

Para probar con Playwright y el historial Git completo, ejecuta desde la raíz `node tests/offline.cjs chromium` o `node tests/offline.cjs webkit`. BROWSER_PATH permite elegir el ejecutable. El ensayo usa un perfil temporal, la versión 1.2.3 y el directorio de GitHub Pages simulado en localhost. WebKit se prueba cortando las conexiones al servidor y Chromium también con el navegador sin red.

## Recordatorios de la versión 1.4.0

El servicio activo es el Worker de Mi lectura bíblica en Sites, separado de Mi Hogar. La rama experimental con Durable Objects no se usa. El administrador mantiene la revisión horaria de /reminders/run en Sites. No hace falta una cuenta de Cloudflare para los lectores.

En iOS 16.4 o posterior, abrir desde la pantalla de inicio. En Android, usar un navegador compatible con Web Push. Ir a Programa, Configuración, Recordatorios. Elegir días y hora y pulsar Activar y probar. La confirmación de envío no garantiza la entrega. Puede haber retrasos por conectividad o ajustes del sistema. Antes de borrar la app, desactivar avisos para eliminar la suscripción del servidor.

El servicio guarda la suscripción, la zona horaria, el horario, la primera fecha pendiente y datos de control de envío. Los títulos se calculan en el dispositivo. Al leer sin conexión, abrir con internet para sincronizar antes del próximo aviso. Los respaldos no incluyen suscripciones.

### Ilustraciones del plan

Cada escena representa un pasaje de los capítulos asignados al día. Mantén el estilo de diorama de arcilla con fondo transparente. Evita incorporar celebraciones como la Navidad, personajes de la tradición católica, aureolas o símbolos devocionales posteriores al relato. Revisa la escena y el título junto con el pasaje antes de publicar.

Para añadir días desde el 54, agrega los archivos `dia-NNN.webp` y los títulos en orden en `illustrations.txt`. Ejecuta `node illustrations.mjs` y publica el catálogo junto con los archivos. Las ilustraciones por sí solas no requieren cambiar la versión de la app.
