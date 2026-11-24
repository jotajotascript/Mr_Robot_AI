import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { buscar } from "../viewmodels/StockViewModel.js";
import { gerarLinkWhatsapp } from "../utils/whatsapp.js";


export function criarFerramentas(contexto) {
  const consultarEstoque = betaZodTool({
    name: "consultar_estoque",
    description:
      "Busca tênis no estoque da StreetFeet em tempo real. Use antes de falar de disponibilidade, preço, cor ou numeração. " +
      "Preencha só os filtros que o cliente mencionou. Retorna até 5 produtos disponíveis e, se não houver, até 3 alternativas com o motivo.",
    inputSchema: z.object({
      marca: z.string().optional().describe("Ex.: Nike, Adidas, Vans, Converse, Puma, Fila, Asics, Mizuno, Olympikus, New Balance"),
      modelo: z.string().optional().describe("Ex.: Air Force 1, Samba OG, Old Skool"),
      cor: z.string().optional().describe("Ex.: Preto, Branco, Rosa"),
      numero: z.number().int().optional().describe("Numeração brasileira, ex.: 42"),
      publico: z.string().optional().describe("Masculino, Feminino ou Infantil"),
      categoria: z.string().optional().describe("Casual, Corrida ou Skate"),
      precoMaximo: z.number().optional().describe("Preço máximo em reais, ex.: 400"),
    }),
    run: async (filtros) => {
      console.log("🔎 consultar_estoque chamada com:", JSON.stringify(filtros));
      let resultado;
      try {
        resultado = await buscar(filtros);
      } catch (erro) {
        // Sem este log o erro some: o SDK repassa ao Claude e a API responde 200.
        console.error("❌ consultar_estoque falhou:", erro);
        throw erro;
      }
      console.log(`✅ consultar_estoque: ${resultado.encontrados.length} encontrados, ${resultado.alternativas.length} alternativas`);
      contexto.produtosConsultados.push(
        ...resultado.encontrados.map((p) => p.sku),
        ...resultado.alternativas.map((p) => p.sku),
      );
      return JSON.stringify(resultado);
    },
  });

  const encaminharWhatsapp = betaZodTool({
    name: "encaminhar_whatsapp",
    description:
      "Mostra ao cliente um botão para continuar no WhatsApp da loja. Use quando o cliente quiser comprar ou precisar de atendimento humano.",
    inputSchema: z.object({
      mensagem: z
        .string()
        .describe("Mensagem que o cliente vai enviar no WhatsApp, ex.: 'Olá! Quero o Nike Air Force 1 – Branco – nº 42 (SKU NIK-0123)'"),
    }),
    run: async ({ mensagem }) => {
      contexto.whatsappUrl = gerarLinkWhatsapp(mensagem);
      return "Botão do WhatsApp gerado. Ele aparece abaixo da sua resposta; não escreva o link no texto.";
    },
  });

  return [consultarEstoque, encaminharWhatsapp];
}