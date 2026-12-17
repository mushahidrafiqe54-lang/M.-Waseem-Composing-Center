export const DEFAULT_WHATSAPP_NUMBER = '923173041317';

export function buildWhatsAppUrl(
  message = 'Assalam-o-Alaikum, I want information about your services.',
  phoneNumber = DEFAULT_WHATSAPP_NUMBER
): string {
  const digits = phoneNumber.replace(/[^0-9]/g, '') || DEFAULT_WHATSAPP_NUMBER;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
