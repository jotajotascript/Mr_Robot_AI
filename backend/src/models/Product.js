import { paraNumero } from "../utils/normalize.js";

const LIMITE_ULTIMAS_UNIDADES = 3;

export class Product {
  constructor({ sku, marca, modelo, categoria, cor, publico, numero, preco, quantidade }) {
    this.sku = sku;
    this.marca = marca;
    this.modelo = modelo;
    this.categoria = categoria;
    this.cor = cor;
    this.publico = publico;
    this.numero = numero;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  
  static fromRow(row) {
    const [sku, marca, modelo, categoria, cor, publico, numero, preco, quantidade] = row;

    return new Product({
      sku: String(sku).trim(),
      marca: String(marca ?? "").trim(),
      modelo: String(modelo ?? "").trim(),
      categoria: String(categoria ?? "").trim(),
      cor: String(cor ?? "").trim(),
      publico: String(publico ?? "").trim(),
      numero: paraNumero(numero),
      preco: paraNumero(preco),
      quantidade: paraNumero(quantidade),
    });
  }

  get disponivel() {
    return this.quantidade > 0;
  }

  get ultimasUnidades() {
    return this.disponivel && this.quantidade <= LIMITE_ULTIMAS_UNIDADES;
  }

  
  toPublicJSON() {
    return {
      sku: this.sku,
      marca: this.marca,
      modelo: this.modelo,
      categoria: this.categoria,
      cor: this.cor,
      publico: this.publico,
      numero: this.numero,
      preco: this.preco,
      disponivel: this.disponivel,
      ultimasUnidades: this.ultimasUnidades,
    };
  }
}