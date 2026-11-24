import { google } from "googleapis";
import { config } from "../config/env.js";

let sheets = null;


export function getSheets() {
  if (!sheets) {
    const credentials = JSON.parse(config.googleServiceAccountJson);
    // Painéis como o da Railway às vezes salvam "\n" como "\\n", o que quebra a chave.
    credentials.private_key = credentials.private_key.replace(/\\n/g, "\n");

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    sheets = google.sheets({ version: "v4", auth });
  }
  return sheets;
}