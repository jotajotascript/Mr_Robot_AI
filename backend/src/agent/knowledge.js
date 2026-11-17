
export const FAQ = [
  {
    tema: "Entrega",
    resposta: "Enviamos para todo o Brasil, de 3 a 10 dias úteis após a confirmação do pagamento.",
  },
  {
    tema: "Frete",
    resposta: "Grátis em compras acima de R$ 299. Abaixo disso, o frete é calculado no WhatsApp pelo CEP.",
  },
  {
    tema: "Trocas e devoluções",
    resposta: "Até 30 dias após o recebimento, com o tênis sem uso e na caixa original. A primeira troca é grátis.",
  },
  {
    tema: "Pagamento",
    resposta: "Pix com 5% de desconto ou cartão de crédito em até 6x sem juros. O pagamento é finalizado pelo WhatsApp.",
  },
  {
    tema: "Loja física",
    resposta: "A StreetFeet é 100% online.",
  },
];

export const FAQ_TEXTO = FAQ.map(({ tema, resposta }) => `- ${tema}: ${resposta}`).join("\n");