import { config } from "../config/env.js";
import { getSheets } from "./sheetsClient.js";
import { Product } from "./Product.js";


const CACHE_MS = 60_000;

let cache = { produtos: null, expiraEm: 0 };

export async function listarTodos() {
  if (cache.produtos && Date.now() < cache.expiraEm) {
    return cache.produtos;
  }

  const resposta = await getSheets().spreadsheets.values.get({
    spreadsheetId: config.googleSheetId,
    range: "Estoque!A2:J",
    valueRenderOption: "UNFORMATTED_VALUE", 
  });

  const produtos = (resposta.data.values ?? [])
    .filter((row) => row[0]) 
    .map((row) => Product.fromRow(row));

  cache = { produtos, expiraEm: Date.now() + CACHE_MS };
  return produtos;
}