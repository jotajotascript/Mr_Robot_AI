export class Message {
  constructor({ sessaoId, origem, mensagem, produtos = [], encaminhadoWhatsapp = false }) {
    this.dataHora = new Date();
    this.sessaoId = sessaoId;
    this.origem = origem; 
    this.mensagem = mensagem;
    this.produtos = produtos;
    this.encaminhadoWhatsapp = encaminhadoWhatsapp;
  }

  
  toRow() {
    return [
      this.dataHora.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      this.sessaoId,
      this.origem,
      this.mensagem,
      [...new Set(this.produtos)].join(", "),
      this.encaminhadoWhatsapp ? "Sim" : "Não",
    ];
  }
}