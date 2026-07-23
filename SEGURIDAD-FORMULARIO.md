# Seguridad del formulario de contacto

## Controles incluidos

- Cloudflare Turnstile, validado nuevamente en el servidor.
- Campo señuelo y tiempo mínimo de llenado.
- Límite orientativo de 5 intentos por IP cada 15 minutos.
- Validación de origen, tipo y tamaño de la solicitud.
- Límites de longitud, validación de correo y escape de HTML.
- Credenciales SMTP solo en variables de entorno.
- Cabeceras de seguridad y política de contenido.

## Configuración necesaria

1. Crear un sitio en Cloudflare Turnstile para `ste.pe` y `www.ste.pe`.
2. En Vercel, agregar estas variables a Production, Preview y Development:

   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: clave pública de Turnstile.
   - `TURNSTILE_SECRET_KEY`: clave secreta de Turnstile.

3. Conservar las variables SMTP existentes:

   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_USER`
   - `SMTP_PASS`
   - `CONTACT_TO`

4. Ejecutar un nuevo despliegue después de guardar las variables.

No se debe guardar ninguna clave real en GitHub ni dentro de este proyecto.

## Pruebas posteriores al despliegue

1. Abrir `https://www.ste.pe/contacto`.
2. Confirmar que aparece la verificación y que el botón se habilita al completarla.
3. Enviar una solicitud real y verificar su recepción.
4. Intentar enviar campos vacíos y confirmar que son rechazados.
5. Revisar los registros de Vercel sin exponer valores de las variables.

El límite en memoria es una defensa complementaria y puede reiniciarse entre
instancias serverless. Para un límite distribuido estricto, debe configurarse
también una regla de rate limiting en Vercel Firewall.
