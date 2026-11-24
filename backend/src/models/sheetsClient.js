import { google } from "googleapis";
import { config } from "../config/env.js";

let sheets = null;

// Painéis como o da Railway podem estragar a chave ao colar (\n viram \\n, espaços,
// quebras de linha perdidas). Aqui a chave é remontada no formato PEM padrão.
function normalizarChave(chave = "") {
  const corpo = chave
    .replace(/-----(BEGIN|END) PRIVATE KEY-----/g, "")
    .replace(/\\+n/g, "")
    .replace(/\s+/g, "");
  const linhas = corpo.match(/.{1,64}/g) ?? [];
  return `-----BEGIN PRIVATE KEY-----\n${linhas.join("\n")}\n-----END PRIVATE KEY-----\n`;
}

// Mostra o formato da chave sem expor o conteúdo.
function diagnosticarChave(chave = "") {
  return {
    tamanho: chave.length,
    comecaCerto: chave.startsWith("-----BEGIN PRIVATE KEY-----"),
    quebrasReais: (chave.match(/\n/g) ?? []).length,
    barraN: (chave.match(/\\n/g) ?? []).length,
  };
}

export function getSheets() {
  if (!sheets) {
    const credentials = JSON.parse(config.googleServiceAccountJson);
    console.log("🔑 Chave do Google recebida:", JSON.stringify(diagnosticarChave(credentials.private_key)));
    credentials.private_key = normalizarChave(credentials.private_key);
    console.log("🔑 Chave do Google após normalizar:", JSON.stringify(diagnosticarChave(credentials.private_key)));

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    sheets = google.sheets({ version: "v4", auth });
  }
  return sheets;
}
