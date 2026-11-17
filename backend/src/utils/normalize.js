
export function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}


export function compactar(texto) {
  return normalizar(texto).replace(/[\s\-_.]/g, "");
}


export function paraNumero(valor) {
  if (typeof valor === "number") return valor;

  let texto = String(valor ?? "").replace(/[^\d.,-]/g, "");
  const ultimaVirgula = texto.lastIndexOf(",");
  const ultimoPonto = texto.lastIndexOf(".");

  if (ultimaVirgula > ultimoPonto) {
    texto = texto.replace(/\./g, "").replace(",", ".");
  } else {
    texto = texto.replace(/,/g, "");
  }

  const numero = Number(texto);
  return Number.isFinite(numero) ? numero : 0;
}