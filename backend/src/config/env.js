import dotenv from "dotenv";

dotenv.config({ quiet: true });

const OBRIGATORIAS = [
  "ANTHROPIC_API_KEY",
  "GOOGLE_SHEET_ID",
  "GOOGLE_SERVICE_ACCOUNT_JSON",
  "WHATSAPP_NUMBER",
];

export const config = {
  port: Number(process.env.PORT) || 3000,
  googleSheetId: process.env.GOOGLE_SHEET_ID,
  googleServiceAccountJson: process.env.GOOGLE_SERVICE_ACCOUNT_JSON,
  whatsappNumber: (process.env.WHATSAPP_NUMBER || "").replace(/\D/g, ""),
};

export function validarAmbiente() {
  const faltando = OBRIGATORIAS.filter((nome) => !process.env[nome]);

  if (faltando.length > 0) {
    console.error("❌ Variáveis de ambiente faltando:", faltando.join(", "));
    console.error("   Copie backend/.env.example para backend/.env e preencha os valores.");
    process.exit(1);
  }

  try {
    JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  } catch {
    console.error("❌ GOOGLE_SERVICE_ACCOUNT_JSON não é um JSON válido (precisa estar em uma linha só).");
    process.exit(1);
  }
}
