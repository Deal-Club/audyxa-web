/**
 * Coordonnées utilisées par la section « Serveur local ».
 *
 * WHATSAPP_NUMBER : numéro confirmé par Audyxa le 2026-12-10 (+229 01 61 04 04 61).
 * WhatsApp à afficher (format international sans "+", ex. "229XXXXXXXXXX").
 * Tant qu'il est null, le bouton WhatsApp n'est pas affiché : on n'invente
 * jamais un canal de contact.
 */
export const WHATSAPP_NUMBER: string | null = "2290161040461";

/** Numéro déjà publié sur le site (en-tête, page contact). */
export const PHONE_DISPLAY = "+229 01 95 24 15 40";
export const PHONE_HREF = "tel:+2290195241540";

/** Formulaire de demande de devis : formulaire de la page contact. */
export const QUOTE_HREF = "/contact";

export function whatsappHref(message: string): string | null {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
