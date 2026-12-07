// Ate 10^7 (~25 s) e a contagem de solucoes ate n = 1000. Roda uma vez, no job das tabelas.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura, todasSolucoes, CLASSES_DIFICEIS } from '../src/medidas.js'
import { bfile } from '../src/juiz.js'

test('ate 10^7: todo n resolvido, e o recorde de passo 26 em 8.803.369', { timeout: 900000 }, () => {
  const r = varredura(1e7)
  assert.equal(r.resolvidos, 9999999)
  assert.equal(r.falhas.length, 0)
  assert.equal(r.hist[0][1], 9919732)
  assert.deepEqual(r.recordes.at(-1), { n: 8803369, passo: 26, x: 2200869, y: '181085300330', z: '3293760527702370' })
  assert.deepEqual([r.nasDificeis, r.foraDoMinimo, r.foraNasDificeis, r.primosForaDoMinimo], [71429, 80267, 22959, 35750])
  for (const x of r.recordes.slice(1)) assert.ok(CLASSES_DIFICEIS.includes(x.n % 840), String(x.n))
})

test('o numero de solucoes bate com a OEIS ate n = 1000', { timeout: 900000 }, () => {
  const A = bfile('b192787.txt'); const B = bfile('b073101.txt')
  for (let n = 1; n <= 1000; n++) assert.deepEqual(todasSolucoes(n), [A[n - 1][1], B[n - 1][1]])
})
