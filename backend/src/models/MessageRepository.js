import { config } from "../config/env.js";
import { getSheets } from "./sheetsClient.js";
import { Message } from "./Message.js";


export async function registrar(dados) {
  const mensagem = new Message(dados);

  try {
    await getSheets().spreadsheets.values.append({
      spreadsheetId: config.googleSheetId,
      range: "Mensagens!A:F",
      valueInputOption: "RAW",
      requestBody: { values: [mensagem.toRow()] },
    });
  } catch (erro) {
    console.error("⚠️  Não foi possível gravar na aba Mensagens:", erro.message);
  }
}