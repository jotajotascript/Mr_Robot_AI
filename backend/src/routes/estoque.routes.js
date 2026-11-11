import { Router } from "express";
import { buscar } from "../viewmodels/StockViewModel.js";

export const estoqueRoutes = Router();

function numeroOuNada(valor) {
  return valor === undefined || valor === "" ? undefined : Number(valor);
}

estoqueRoutes.get("/", async (req, res) => {
  const { marca, modelo, cor, publico, categoria, numero, precoMaximo } = req.query;

  try {
    const resultado = await buscar({
      marca,
      modelo,
      cor,
      publico,
      categoria,
      numero: numeroOuNada(numero),
      precoMaximo: numeroOuNada(precoMaximo),
    });
    res.json(resultado);
  } catch (erro) {
    console.error("❌ Erro ao consultar o estoque:", erro.message);
    res.status(503).json({ erro: "Não foi possível consultar a planilha de estoque." });
  }
});
