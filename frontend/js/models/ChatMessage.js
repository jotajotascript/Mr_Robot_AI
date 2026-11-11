export class ChatMessage {
  constructor(role, text, { whatsappUrl = null, local = false } = {}) {
    this.role = role; // "user" | "assistant"
    this.text = text;
    this.whatsappUrl = whatsappUrl;
    this.local = local; // true = só aparece na tela, não vai para a API (ex.: saudação)
  }
}
