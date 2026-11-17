import { config } from "../config/env.js";


export function gerarLinkWhatsapp(mensagem) {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;
}