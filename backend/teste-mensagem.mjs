import { registrar } from "./src/models/MessageRepository.js";

await registrar({
  sessaoId: "teste-joao",
  origem: "cliente",
  mensagem: "Linha de teste, pode apagar",
  produtos: ["ADI-0037"],
  encaminhadoWhatsapp: true,
});

console.log("registrar() terminou sem lançar erro");