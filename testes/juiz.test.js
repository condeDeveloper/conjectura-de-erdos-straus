import { test } from 'node:test'
import assert from 'node:assert/strict'
import { menorFator, resolve } from '../src/erdos.js'
import { todasSolucoes } from '../src/medidas.js'
import { menorXForcaBruta, somaIgual, bfile } from '../src/juiz.js'

test('o menor x pelos divisores e o mesmo da forca bruta, e a soma confere, ate n = 3000', () => {
  const spf = menorFator(3000)
  for (let n = 2; n <= 3000; n++) {
    const s = resolve(n, spf)
    assert.equal(s.x, menorXForcaBruta(n), 'n = ' + n)
    assert.ok(somaIgual(n, s.x, s.y, s.z), 'soma ' + n)
  }
})

test('o numero de solucoes bate com a A192787 e a A073101 ate n = 300', () => {
  const A = bfile('b192787.txt'); const B = bfile('b073101.txt')
  for (let n = 1; n <= 300; n++) assert.deepEqual(todasSolucoes(n), [A[n - 1][1], B[n - 1][1]], 'n = ' + n)
})
