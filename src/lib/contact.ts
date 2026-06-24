// Placeholders — substituir pelos contatos reais.
export const WHATSAPP_NUMBER = "5500000000000"; // formato internacional, sem símbolos
export const WHATSAPP_DISPLAY = "(00) 00000-0000";
export const EMAIL = "contato@humacred.com.br";

const defaultMsg = "Olá! Gostaria de saber mais sobre as soluções da Humacred.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  defaultMsg,
)}`;

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
