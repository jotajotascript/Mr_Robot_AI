import Anthropic from "@anthropic-ai/sdk";
import { PERSONA } from "./persona.js";
import { criarFerramentas } from "./tools.js";
import { gerarLinkWhatsapp } from "../utils/whatsapp.js";

const MODELO = "claude-opus-5-5"; 

let client = null;


function getClient() {
  if (!client) client = new Anthropic();
  return client;
}


export async function responder(historico) {
  const contexto = { produtosConsultados: [], whatsappUrl: null };

  
  const final = await getClient().beta.messages.toolRunner({
    model: MODELO,
    max_tokens: 16000,
    system: PERSONA,
    output_config: { effort: "low" }, 
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default", 
    tools: criarFerramentas(contexto),
    messages: historico,
  });

  if (final.stop_reason === "refusal") {
    return {
      texto: "Isso eu não consigo responder por aqui. Que tal falar com a gente no WhatsApp? 👟",
      whatsappUrl: gerarLinkWhatsapp("Olá! Preciso de ajuda."),
      produtosConsultados: contexto.produtosConsultados,
    };
  }

  const texto = final.content
    .filter((bloco) => bloco.type === "text")
    .map((bloco) => bloco.text)
    .join("\n")
    .trim();

  return {
    texto: texto || "Opa, me perdi aqui 🤖 Pode repetir?",
    whatsappUrl: contexto.whatsappUrl,
    produtosConsultados: contexto.produtosConsultados,
  };
}