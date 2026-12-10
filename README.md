# Constructora LD C.A. — sitio corporativo V2
Next.js App Router + TypeScript. Node 22+. Recursos existentes en public/ conservados.
```sh
npm install
npm run typecheck
npm run build
npm run dev
```
## Revisión antes de publicar
- Confirmar los servicios adicionales al alcance de construcción y revestimientos con la empresa.
- Experiencia aportada: construcción y revestimiento para El Tijerazo en Sambil. Confirmar sede, autorización de mención pública y demás datos antes de publicación. No se incluyen fotos atribuidas a la obra.
- Fotografía ilustrativa de ejecución de obra: https://www.pexels.com/photo/construction-workers-pouring-concrete-on-job-site-37121406/ (Pexels, uso gratuito). No representa una obra de LD. La imagen se muestra con proporción 3:2 sin recorte.
- Confirmar datos legales, contacto, cobertura y política de privacidad. Configurar NEXT_PUBLIC_WHATSAPP y/o NEXT_PUBLIC_CONTACT_EMAIL a partir de .env.example. Si no se configuran, el formulario descarga una solicitud sin enviarla.
- Paleta propuesta: #0C2C43, #07547D, #E4B52E, #17191C, #F2F1ED. Tipografía de sistema para evitar descargas adicionales; no se modificó el logo original.
- No publicar hasta validar compilación, visuales y contenido.

## SEO
- Cada página y ficha tiene título, descripción, canonical, Open Graph y Twitter Cards propios. Sitemap generado con las 13 rutas públicas. Robots permite rastrear las páginas; las previews reciben noindex y no publican URLs de prueba en el sitemap.
- Datos estructurados Organization, WebSite, BreadcrumbList y Service (construcción y revestimientos confirmados). No se inventan ubicación, teléfono, reseñas ni área de cobertura.
- URL canónica inicial: https://constructoraldweb.vercel.app (dominio verificado en Vercel). Al conectar dominio propio, configurar NEXT_PUBLIC_SITE_URL en producción y volver a desplegar. Configurar GOOGLE_SITE_VERIFICATION con el token de Search Console y enviar sitemap.xml. Revisar indexación y resultados; no se garantiza posición.

## Revisión legal antes del lanzamiento definitivo
- Datos corporativos transcritos de factura aportada: razón social, RIF, ciudad, correo y teléfono. Confirmar vigencia ante SENIAT y autorización de publicación, en especial dirección fiscal completa y si el número admite WhatsApp. No publicar facturas, números de control, datos del cliente ni importes.
- Caso comercial anonimizado hasta confirmar autorización para mencionar clientes o marcas; no se atribuye la factura a El Tijerazo. Confirmar disponibilidad de remodelaciones, mantenimiento, instalaciones e impermeabilización; se marcan como sujetas a consulta y quedan noindex hasta validación.
- Aviso legal y política de privacidad: borradores operativos que debe aprobar la empresa con asesor jurídico venezolano. Validar permisos, obligaciones fiscales, tratamiento y retención de datos, uso de correo y proveedores. No hay venta ni cobro en línea. No añadir trackers sin revisar privacidad.

## Dominio definitivo
URL canónica: https://constructorald.com. www redirige al dominio raíz mediante Vercel. Los siete servicios han sido confirmados por el usuario como reales y autorizados; se habilita su indexación en producción. Mantener las previews fuera del índice. Verificar DNS y HTTPS antes de enviar https://constructorald.com/sitemap.xml a Search Console.

## Portafolio fotográfico
El sitio incorpora automáticamente los cinco archivos WebP de la obra comercial al estar presentes en public/images. Son fotogramas del vídeo suministrado por el usuario, conservando la proporción 368 × 656. No se identifica el cliente ni se presenta como obra finalizada. El inicio muestra dos fotografías y la página /proyectos una galería ampliable. Si faltan los archivos, el sitio mantiene la ilustración y evita enlaces rotos. No cambiar sitemap ni URL de proyectos.

## GA4 / medición opcional
ID G-25EKGMK08T. Solo se carga gtag.js en constructorald.com con consentimiento afirmativo, no en previews. Eventos manuales page_view (sin query), contact_click y quote_prepare (solo canal). quote_prepare significa abrir una solicitud, no envío ni venta. Rechazar deshabilita y limpia cookies accesibles; la preferencia dura 180 días. En GA4 desactivar Medición mejorada para evitar duplicados y recogida automática innecesaria; mantener Google Signals, publicidad personalizada y recogida de datos proporcionados por usuarios desactivados. Verificar en tiempo real y en DevTools que rechazar no inicia llamadas a Google Analytics. La política de privacidad ha sido actualizada y requiere aprobación de la empresa.

## IndexNow
La clave pública se aloja en la raíz. GitHub Actions ejecuta scripts/indexnow.mjs al actualizar main y espera la confirmación del commit en producción mediante /api/site-release. La primera ejecución envía las URLs del sitemap; las posteriores comparan cambios con la última ejecución exitosa y notifican contenido afectado. No envía previews ni requiere credenciales de Vercel o Bing. El estado se revisa en Actions e IndexNow de Bing. HTTP 200/202 confirma recepción (202: validación pendiente), no garantiza indexación. El endpoint de versión expone solo una huella del commit, no datos privados. No se notifica Google mediante este protocolo.

## Portafolio y contenido corporativo
El usuario confirmó que las cinco fotografías pertenecen a los trabajos de construcción y revestimientos en El Tijerazo, Sambil Maracaibo. Referencia nominativa descriptiva; no implica patrocinio ni se usa el logo del establecimiento. No se atribuyen importes, fechas, medidas o partidas de una factura a este proyecto. Se conserva el registro de obra en ejecución. Nueva ficha /proyectos/el-tijerazo-sambil incluida en sitemap y analytics. Las siete fichas de servicio incluyen información propia, aplicaciones y preguntas frecuentes.

## Vista previa al compartir
Imágenes JPEG de 1200 × 630 generadas estáticamente en /social/constructora-ld-v1.jpg y /social/el-tijerazo-v1.jpg con el logotipo propio y una fotografía real del proyecto, respectivamente. Open Graph y Twitter Cards incluyen URL HTTPS absoluta, tamaño y tipo. No se modifican las URL canónicas ni el sitemap. Cambiar el sufijo de versión al actualizar una portada. En la ficha del proyecto se enlaza al Instagram que figura en el directorio oficial de Sambil Maracaibo y a la propia ficha de Sambil; el uso de un logo de terceros queda pendiente de autorización.
