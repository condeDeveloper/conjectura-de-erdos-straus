import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura, CLASSES_DIFICEIS } from '../src/medidas.js'

const r = varredura(1e6)

test('todo n ate 10^6 tem solucao conferida', () => {
  assert.equal(r.resolvidos, 999999)
  assert.deepEqual(r.falhas, [])
})

test('o passo: 990.581 resolvidos no menor x possivel, e o maior passo e 14', () => {
  assert.deepEqual(r.hist.slice(0, 4), [[0, 990581], [1, 8175], [2, 801], [3, 164]])
  assert.deepEqual(r.recordes.map(x => [x.n, x.passo]), [[49, 1], [1129, 2], [1201, 5], [21169, 7], [118801, 14]])
})

test('depois do 49, todo recorde do passo e um primo numa das seis classes dificeis', () => {
  const ehPrimo = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1 }
  for (const x of r.recordes.slice(1)) {
    assert.ok(ehPrimo(x.n), String(x.n))
    assert.ok(CLASSES_DIFICEIS.includes(x.n % 840), String(x.n))
  }
  assert.ok(!CLASSES_DIFICEIS.includes(49))
})

test('as classes dificeis de Mordell: 7.144 n, e 2.702 deles fora do menor x', () => {
  assert.deepEqual([r.nasDificeis, r.foraDoMinimo, r.foraNasDificeis, r.primosForaDoMinimo], [7144, 9418, 2702, 4540])
})
