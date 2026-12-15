import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dominioPermitido } from '../src/utils/dominio.js';

const ifpr = ['ifpr.edu.br'];

test('aceita o domínio e os subdomínios', () => {
  assert.equal(dominioPermitido('https://ifpr.edu.br', ifpr), true);
  assert.equal(dominioPermitido('https://www.ifpr.edu.br/cursos', ifpr), true);
  assert.equal(dominioPermitido('https://reitoria.ifpr.edu.br', ifpr), true);
});

test('bloqueia outros sites, mesmo parecidos', () => {
  assert.equal(dominioPermitido('https://google.com', ifpr), false);
  assert.equal(dominioPermitido('https://ifpr.edu.br.golpe.com', ifpr), false);
  assert.equal(dominioPermitido('https://falsoifpr.edu.br', ifpr), false);
});

test('bloqueia http, outros esquemas e url inválida', () => {
  assert.equal(dominioPermitido('http://www.ifpr.edu.br', ifpr), false);
  assert.equal(dominioPermitido('mailto:contato@ifpr.edu.br', ifpr), false);
  assert.equal(dominioPermitido('não é url', ifpr), false);
});
