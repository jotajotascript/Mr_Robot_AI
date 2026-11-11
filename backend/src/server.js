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
app.use(express.json({ limit: "50kb" }));

const pastaFrontend = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../frontend");
app.use(express.static(pastaFrontend));

app.use("/api/health", healthRoutes);
app.use("/api/config", configRoutes);
app.use("/api/estoque", estoqueRoutes);
app.use("/api/chat", chatRoutes);

app.listen(config.port, () => {
  console.log(`🤖 Mr Robot no ar em http://localhost:${config.port}`);
});
