// Fala com o backend (/api/chat e /api/config).
// Com ?demo na URL (ex.: localhost:3000/?demo) usa respostas sem api

const TIMEOUT_MS = 30_000;
const WHATSAPP_DEMO = "https://wa.me";

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requisitar(url, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(url, { ...opcoes, signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (erro) {
    if (erro.name === "TimeoutError") {
      throw new Error("O Mr Robot demorou demais pra responder 🤖 Tentar de novo?");
    }
    throw new Error("Sem conexão com a loja agora. Chame no WhatsApp");
  }

  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro ?? "Opa, deu um curto aqui 🤖 Tentar de novo?");
  }
  return corpo;
}

export class ApiClient {
  constructor({ modoDemo = false } = {}) {
    this.modoDemo = modoDemo;
  }

  async enviar(sessaoId, historico) {
    if (this.modoDemo) {
      await esperar(1000);
      return respostaFalsa(historico.at(-1).content);
    }

    return requisitar("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessaoId, mensagens: historico }),
    });
  }

  async buscarConfig() {
    if (this.modoDemo) {
      const mensagem = "Olá, StreetFeet! Vim pelo link da bio 👟";
      return { whatsappUrl: `${WHATSAPP_DEMO}?text=${encodeURIComponent(mensagem)}` };
    }

    return requisitar("/api/config");
  }
}

function respostaFalsa(texto) {
  const pergunta = texto.toLowerCase();

  if (pergunta.includes("entrega") || pergunta.includes("frete") || pergunta.includes("prazo")) {
    return {
      texto: "Enviamos para todo o Brasil, de 3 a 10 dias úteis após o pagamento 🚚\nFrete grátis acima de R$ 299. Quer ver algum tênis?",
      whatsappUrl: null,
    };
  }

  if (pergunta.includes("troca") || pergunta.includes("devolu")) {
    return {
      texto: "Você tem até 30 dias para trocar, com o tênis sem uso e na caixa. A primeira troca é grátis 🔁",
      whatsappUrl: null,
    };
  }

  if (pergunta.includes("quero") || pergunta.includes("comprar")) {
    const mensagem = "Olá! Quero o Nike Air Force 1 – Branco – nº 42 (SKU NIK-0123)";
    return {
      texto: "Boa escolha! Toca no botão abaixo pra fechar com a gente no WhatsApp 👟",
      whatsappUrl: `${WHATSAPP_DEMO}?text=${encodeURIComponent(mensagem)}`,
    };
  }

  return {
    texto: "Achei estas opções pra você 👟\nNike Air Force 1 – Branco – nº 42 – R$ 799,90\nNike Dunk Low – Preto/Branco – nº 42 – R$ 899,90\nQuer alguma delas?",
    whatsappUrl: null,
  };
}
