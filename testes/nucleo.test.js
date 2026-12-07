import { test } from 'node:test'
import assert from 'node:assert/strict'
import { menorFator, resolve, confere } from '../src/erdos.js'

const spf = menorFator(10000)

test('solucoes pequenas com o menor x', () => {
  const s = n => { const r = resolve(n, spf); return [r.x, Number(r.y), Number(r.z), r.passo] }
  assert.deepEqual(s(2), [1, 2, 2, 0])
  assert.deepEqual(s(5), [2, 4, 20, 0])
  assert.deepEqual(s(73), [20, 210, 30660, 1])
  assert.deepEqual(s(1009), [253, 85100, 944524900, 0])
})

test('49 e o primeiro n em que o menor x possivel nao serve', () => {
  for (let n = 2; n < 49; n++) assert.equal(resolve(n, spf).passo, 0, String(n))
  assert.equal(resolve(49, spf).passo, 1)
})

test('o certificado recusa uma solucao errada', () => {
  assert.ok(confere(5, { x: 2, y: 4n, z: 20n }))
  assert.ok(!confere(5, { x: 2, y: 4n, z: 21n }))
})
