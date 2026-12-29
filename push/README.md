# Recordatorios de Mi lectura bíblica

El administrador despliega este directorio una sola vez. Los lectores no necesitan una cuenta de Cloudflare.

1. En Workers & Pages de Cloudflare, crea un Worker importando el repositorio trazka/-mi-lectura-biblica desde GitHub. Selecciona la rama recordatorios, el directorio raíz push y el comando de despliegue npx wrangler deploy. Usa el nombre lectura-avisos. Si se solicita, registra un subdominio workers.dev.
2. Comparte únicamente la dirección pública https://lectura-avisos.…workers.dev. No compartas credenciales. El servicio solo acepta POST desde el origen de GitHub Pages configurado.
3. Antes de publicar, configura pushURL en index.html con esa URL, ejecuta node release.mjs 1.4.0 y prueba el alta y la recepción con la app cerrada en iOS y Android. Verifica que marcar la lectura suspenda el siguiente aviso y comprueba la baja.

Cada dispositivo mantiene una clave aleatoria local separada de los respaldos. El Durable Object conserva la suscripción, las claves VAPID, la hora, días, zona, próxima fecha pendiente y control del último envío. Desactivar elimina el registro. Las suscripciones vencidas se eliminan al recibir 404 o 410. Si el usuario borra datos sin desactivar una suscripción pausada puede quedar un registro sin actividad. Revisa las cuotas de Workers y Durable Objects antes de ampliar el uso.

Los avisos usan Web Push sin contenido. El Service Worker prepara el texto localmente con la última copia sincronizada del plan. Al leer sin conexión, vuelve a abrir la app con internet para sincronizar. Un aviso ya programado podría llegar antes de esa sincronización. La hora omitida al adelantar relojes se salta ese día.

Pruebas locales desde push con npm ci, npm test y npx wrangler dev --local. Las pruebas simulan el proveedor y no envían avisos a dispositivos.
