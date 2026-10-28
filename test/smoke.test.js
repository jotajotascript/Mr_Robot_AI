const test = require('node:test');
const assert = require('node:assert');

// Teste inicial apenas para validar que o pipeline do GitHub Actions funciona.
// Pode ser removido quando os testes reais forem criados.
test('o pipeline está funcionando', () => {
  assert.strictEqual(1 + 1, 2);
});
