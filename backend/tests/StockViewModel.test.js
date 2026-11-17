import { test } from "node:test";
import assert from "node:assert/strict";
import { Product } from "../src/models/Product.js";
import { filtrarEstoque } from "../src/viewmodels/StockViewModel.js";

// Linhas copiadas da planilha estoque_ecommerce_tenis.xlsx
const produtos = [
  ["ADI-0700", "Adidas", "Gazelle", "Casual", "Cinza", "Feminino", 34, 708.9, 1, 708.9],
  ["ADI-0080", "Adidas", "Gazelle", "Casual", "Cinza/Laranja", "Feminino", 35, 617.9, 10, 6179],
  ["ADI-0037", "Adidas", "Gazelle", "Casual", "Vermelho", "Feminino", 36, 671.9, 9, 6047.1],
  ["ADI-0384", "Adidas", "Gazelle", "Casual", "Cinza", "Feminino", 36, 708.9, 0, 0],
  ["ADI-0701", "Adidas", "Gazelle", "Casual", "Vermelho", "Feminino", 37, 683.9, 4, 2735.6],
  ["ADI-0192", "Adidas", "Samba OG", "Casual", "Verde", "Masculino", 41, 672.9, 0, 0],
  ["ADI-0267", "Adidas", "Gazelle", "Casual", "Preto", "Masculino", 41, 629.9, 2, 1259.8],
  ["ADI-0447", "Adidas", "Runfalcon 5", "Corrida", "Azul", "Masculino", 43, 317.9, 41, 13033.9],
  ["VNS-0162", "Vans", "Sk8-Hi", "Skate", "Vermelho", "Masculino", 41, "R$ 489.90", 0, "R$ 0.00"],
  ["VNS-0772", "Vans", "Sk8-Hi", "Skate", "Bege", "Masculino", 41, "R$ 498.90", 11, "R$ 5,487.90"],
].map((row) => Product.fromRow(row));

const skus = (lista) => lista.map((p) => p.sku);

test("encontra produto disponível ignorando acento, maiúscula e espaço", () => {
  const resultado = filtrarEstoque(produtos, { modelo: "gazélle", cor: "vermelho", numero: 36 });
  assert.deepEqual(skus(resultado.encontrados), ["ADI-0037"]);
  assert.equal(resultado.alternativas.length, 0);
});

test("compara modelo sem hífen nem espaço (sk8 hi = Sk8-Hi)", () => {
  const resultado = filtrarEstoque(produtos, { modelo: "sk8 hi" });
  assert.deepEqual(skus(resultado.encontrados), ["VNS-0772"]);
});

test("converte preço em texto (R$ 498.90) para número", () => {
  const [sk8] = filtrarEstoque(produtos, { modelo: "sk8-hi", cor: "bege" }).encontrados;
  assert.equal(sk8.preco, 498.9);
});

test("marca últimas unidades e esconde a quantidade exata", () => {
  const [gazelle] = filtrarEstoque(produtos, { modelo: "gazelle", numero: 34 }).encontrados;
  assert.equal(gazelle.ultimasUnidades, true);
  assert.equal(gazelle.quantidade, undefined);
});

test("produto esgotado: oferece outra cor e numeração vizinha", () => {
  const resultado = filtrarEstoque(produtos, { modelo: "gazelle", cor: "cinza", numero: 36 });

  assert.equal(resultado.encontrados.length, 0);
  assert.match(resultado.observacao, /esgotado/);
  assert.deepEqual(
    resultado.alternativas.map((p) => [p.sku, p.motivo]),
    [
      ["ADI-0037", "mesmo modelo em outra cor"],
      ["ADI-0080", "numeração vizinha (a forma pode variar)"],
      ["ADI-0701", "numeração vizinha (a forma pode variar)"],
    ],
  );
});

test("modelo esgotado: sugere modelo parecido da mesma categoria", () => {
  const resultado = filtrarEstoque(produtos, { modelo: "samba", numero: 41, publico: "masculino" });

  assert.equal(resultado.encontrados.length, 0);
  assert.deepEqual(skus(resultado.alternativas), ["ADI-0267"]);
  assert.equal(resultado.alternativas[0].motivo, "modelo parecido");
});

test("modelo que a loja não tem: avisa e sugere pela numeração", () => {
  const resultado = filtrarEstoque(produtos, { modelo: "yeezy", numero: 43 });

  assert.equal(resultado.encontrados.length, 0);
  assert.match(resultado.observacao, /não trabalha/);
  assert.deepEqual(skus(resultado.alternativas), ["ADI-0447"]);
});

test("filtra por preço máximo", () => {
  const resultado = filtrarEstoque(produtos, { publico: "masculino", precoMaximo: 500 });
  assert.deepEqual(skus(resultado.encontrados), ["ADI-0447", "VNS-0772"]);
});

test("limita a 5 resultados e pede para refinar", () => {
  const resultado = filtrarEstoque(produtos, {});
  assert.equal(resultado.encontrados.length, 5);
  assert.match(resultado.observacao, /refinar/);
});