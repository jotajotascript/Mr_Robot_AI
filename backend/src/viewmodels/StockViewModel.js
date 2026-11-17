import { listarTodos } from "../models/StockRepository.js";
import { compactar } from "../utils/normalize.js";

const MAX_ENCONTRADOS = 5;
const MAX_ALTERNATIVAS = 3;


function combina(valorDoProduto, filtro) {
  if (filtro === undefined || filtro === null || filtro === "") return true;
  return compactar(valorDoProduto).includes(compactar(filtro));
}

function corresponde(produto, filtros) {
  return (
    combina(produto.marca, filtros.marca) &&
    combina(produto.modelo, filtros.modelo) &&
    combina(produto.cor, filtros.cor) &&
    combina(produto.publico, filtros.publico) &&
    combina(produto.categoria, filtros.categoria) &&
    (filtros.numero == null || produto.numero === filtros.numero) &&
    (filtros.precoMaximo == null || produto.preco <= filtros.precoMaximo)
  );
}


function montarTentativasDeAlternativa(produtos, filtros) {
  const tentativas = [];

  if (filtros.cor) {
    tentativas.push({ motivo: "mesmo modelo em outra cor", filtros: { ...filtros, cor: undefined } });
  }

  if (filtros.numero != null) {
    for (const vizinho of [filtros.numero - 1, filtros.numero + 1]) {
      tentativas.push({
        motivo: "numeração vizinha (a forma pode variar)",
        filtros: { ...filtros, cor: undefined, numero: vizinho },
      });
    }
  }

  
  const referencia = produtos.find((p) => corresponde(p, { marca: filtros.marca, modelo: filtros.modelo }));
  const categoria = filtros.categoria ?? (filtros.modelo || filtros.marca ? referencia?.categoria : undefined);

  if (categoria || filtros.publico || filtros.numero != null) {
    tentativas.push({
      motivo: "modelo parecido",
      filtros: {
        categoria,
        publico: filtros.publico,
        numero: filtros.numero,
        precoMaximo: filtros.precoMaximo,
      },
    });
  }

  return tentativas;
}

function buscarAlternativas(produtos, filtros) {
  const alternativas = [];
  const jaUsados = new Set();

  for (const tentativa of montarTentativasDeAlternativa(produtos, filtros)) {
    for (const produto of produtos) {
      if (alternativas.length >= MAX_ALTERNATIVAS) return alternativas;
      if (!produto.disponivel || jaUsados.has(produto.sku)) continue;
      if (!corresponde(produto, tentativa.filtros)) continue;

      jaUsados.add(produto.sku);
      alternativas.push({ ...produto.toPublicJSON(), motivo: tentativa.motivo });
    }
  }

  return alternativas;
}


export function filtrarEstoque(produtos, filtros = {}) {
  const correspondentes = produtos.filter((p) => corresponde(p, filtros));
  const disponiveis = correspondentes.filter((p) => p.disponivel);

  let observacao;
  let alternativas = [];

  if (disponiveis.length > MAX_ENCONTRADOS) {
    observacao = `Mostrando ${MAX_ENCONTRADOS} de ${disponiveis.length} opções disponíveis. Pergunte ao cliente cor, número ou faixa de preço para refinar.`;
  } else if (disponiveis.length > 0) {
    observacao = "Produtos disponíveis encontrados.";
  } else if (correspondentes.length > 0) {
    observacao = "O produto existe no catálogo, mas está esgotado nas opções pedidas.";
    alternativas = buscarAlternativas(produtos, filtros);
  } else {
    observacao = "Nenhum produto do catálogo corresponde a essa busca. A StreetFeet não trabalha com esse item.";
    alternativas = buscarAlternativas(produtos, filtros);
  }

  return {
    encontrados: disponiveis.slice(0, MAX_ENCONTRADOS).map((p) => p.toPublicJSON()),
    alternativas,
    observacao,
  };
}

export async function buscar(filtros) {
  const produtos = await listarTodos();
  return filtrarEstoque(produtos, filtros);
}