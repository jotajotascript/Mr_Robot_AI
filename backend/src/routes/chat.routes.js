import { Router } from "express";
import rateLimit from "express-rate-limit";
import Anthropic from "@anthropic-ai/sdk";
import { processarMensagem, ErroValidacao } from "../viewmodels/ChatViewModel.js";

export const chatRoutes = Router();

chatRoutes.use(
  rateLimit({
    windowMs: 60_000,
    limit: 20,
    message: { erro: "Muitas mensagens em pouco tempo. Espera um minutinho e tenta de novo 🤖" },
  }),
);

chatRoutes.post("/", async (req, res) => {
  try {
    const resposta = await processarMensagem(req.body);
    res.json(resposta);
  } catch (erro) {
    if (erro instanceof ErroValidacao) {
      return res.status(400).json({ erro: erro.message });
    }

    console.error("❌ Erro no /api/chat:", erro);

    const status = erro instanceof Anthropic.APIError ? 503 : 500;
    res.status(status).json({ erro: "Opa, deu um curto aqui 🤖 Tenta de novo em instantes?" });
  }
});
