import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { config, validarAmbiente } from "./config/env.js";
import { healthRoutes } from "./routes/health.routes.js";
import { configRoutes } from "./routes/config.routes.js";
import { estoqueRoutes } from "./routes/estoque.routes.js";
import { chatRoutes } from "./routes/chat.routes.js";

validarAmbiente();

const app = express();

app.set("trust proxy", 1);

// Log de cada requisição: método, caminho, status, tempo e tamanho da resposta.
app.use((req, res, next) => {
  const inicio = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - inicio;
    const tamanho = res.getHeader("content-length") ?? "-";
    console.log(`➡️  ${req.method} ${req.originalUrl} → ${res.statusCode} (${ms} ms, ${tamanho} bytes)`);
  });
  next();
});

app.use(express.json({ limit: "50kb" }));

const pastaFrontend = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../frontend");
console.log(`📁 Frontend: ${pastaFrontend} | existe: ${fs.existsSync(pastaFrontend)} | index.html: ${fs.existsSync(path.join(pastaFrontend, "index.html"))}`);
app.use(express.static(pastaFrontend));

app.use("/api/health", healthRoutes);
app.use("/api/config", configRoutes);
app.use("/api/estoque", estoqueRoutes);
app.use("/api/chat", chatRoutes);

// Qualquer rota que não existe cai aqui, para aparecer no log.
app.use((req, res) => {
  console.warn(`⚠️  Rota não encontrada: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ erro: "Rota não encontrada" });
});

// Erros que escaparam das rotas.
app.use((erro, req, res, next) => {
  console.error(`❌ Erro em ${req.method} ${req.originalUrl}:`, erro);
  res.status(500).json({ erro: "Erro interno" });
});

app.listen(config.port, "0.0.0.0", () => {
  console.log(`🤖 Mr Robot no ar na porta ${config.port} (PORT do ambiente: ${process.env.PORT ?? "não definida"})`);
});
