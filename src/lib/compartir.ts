/**
 * El texto que se le pasa a la hoja de compartir del sistema.
 *
 * ── EL FALLO QUE ESTO ARREGLA ───────────────────────────────────────────────
 * El mensaje de compartir trae el enlace escrito dentro («Reunión de Navidad —
 * https://lacasadedios.cl/…»), porque así lo necesita el enlace directo a
 * WhatsApp, que solo acepta un texto. Pero `navigator.share` recibe el texto Y
 * la dirección por separado, y WhatsApp, Telegram y compañía los pegan uno
 * detrás del otro: el enlace salía DOS veces. Lo reportó la iglesia el
 * 15-12-2026 al compartir la noticia de Navidad.
 *
 * Así que a la hoja del sistema se le da el mensaje SIN el enlace, y el enlace
 * va solo en `url`, que es donde cada aplicación lo espera para armar su vista
 * previa. Se quita también el separador que quedaba colgando («Título —»).
 */
export function textoParaCompartir(texto: string, url: string): string {
  if (!url || !texto.includes(url)) return texto.trim();
  return texto
    .split(url)
    .join(' ')
    .replace(/\s*[—–\-:|·]\s*$/, '') // el separador que quedó al final
    .replace(/^\s*[—–\-:|·]\s*/, '') // o al principio
    .replace(/\s+([.,;!?])/g, '$1')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}
