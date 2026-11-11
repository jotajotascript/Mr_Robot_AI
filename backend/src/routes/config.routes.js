import { Router } from "express";
import { gerarLinkWhatsapp } from "../utils/whatsapp.js";

export const configRoutes = Router();

configRoutes.get("/", (req, res) => {
  res.json({
    whatsappUrl: gerarLinkWhatsapp("Olá, StreetFeet! Vim pelo link da bio 👟"),
  });
});
