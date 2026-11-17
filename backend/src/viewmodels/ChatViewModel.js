import { responder } from "../agent/MrRobotAgent.js";
import { registrar } from "../models/MessageRepository.js";

const MAX_MENSAGENS = 20;
const MAX_CARACTERES_CLIENTE = 500;
const MAX_CARACTERES_AGENTE = 3000;

export class ErroValidacao extends Error {}


export function prepararHistorico(corpo) {
  const { sessaoId, mensagens } = corpo ?? {};

  if (typeof sessaoId !== "string" || sessaoId.length === 0 || sessaoId.length > 100) {
    throw new ErroValidacao("sessaoId inválido.");
  }
  if (!Array.isArray(mensagens) || mensagens.length === 0) {
    throw new ErroValidacao("Envie ao menos uma mensagem.");
  }

  const historico = [];

  for (const { role, content } of mensagens.slice(-MAX_MENSAGENS)) {
    if (role !== "user" && role !== "assistant") {
      throw new ErroValidacao("role deve ser 'user' ou 'assistant'.");
    }
    if (typeof content !== "string" || content.trim().length === 0) {
      throw new ErroValidacao("Mensagem vazia.");
    }

    const limite = role === "user" ? MAX_CARACTERES_CLIENTE : MAX_CARACTERES_AGENTE;
    if (content.length > limite) {
      throw new ErroValidacao(`Mensagem muito longa (máximo ${limite} caracteres).`);
    }

    
    const anterior = historico.at(-1);
    if (anterior?.role === role) {
      anterior.content += `\n${content.trim()}`;
    } else {
      historico.push({ role, content: content.trim() });
    }
  }

  
  while (historico[0]?.role === "assistant") historico.shift();
  if (historico.at(-1)?.role !== "user") {
    throw new ErroValidacao("A última mensagem deve ser do cliente.");
  }

  return { sessaoId, historico };
}

export async function processarMensagem(corpo) {
  const { sessaoId, historico } = prepararHistorico(corpo);

  
  registrar({ sessaoId, origem: "cliente", mensagem: historico.at(-1).content });

  const resposta = await responder(historico);

  registrar({
    sessaoId,
    origem: "mr_robot",
    mensagem: resposta.texto,
    produtos: resposta.produtosConsultados,
    encaminhadoWhatsapp: Boolean(resposta.whatsappUrl),
  });

  return { texto: resposta.texto, whatsappUrl: resposta.whatsappUrl };
}