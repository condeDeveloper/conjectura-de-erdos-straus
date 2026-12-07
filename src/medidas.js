// As contas que viram tabela no README.

import { menorFator, resolve, confere } from './erdos.js'

// As seis classes modulo 840 que as identidades de Mordell nao resolvem.
export const CLASSES_DIFICEIS = [1, 121, 169, 289, 361, 529]

// Uma varredura de 2 a N: toda solucao e conferida em BigInt; junta o histograma do passo (quanto
// x passou do menor possivel), os recordes do passo e quantos n de passo > 0 caem nas classes dificeis.
export function varredura (N) {
  const spf = menorFator(N)
  const r = { N, resolvidos: 0, falhas: [], hist: new Map(), recordes: [], foraDoMinimo: 0, foraNasDificeis: 0, nasDificeis: 0, primosForaDoMinimo: 0 }
  let maior = 0
  for (let n = 2; n <= N; n++) {
    const s = resolve(n, spf)
    if (!s || !confere(n, s)) { r.falhas.push(n); continue }
    r.resolvidos++
    r.hist.set(s.passo, (r.hist.get(s.passo) || 0) + 1)
    const dificil = CLASSES_DIFICEIS.includes(n % 840)
    if (dificil) r.nasDificeis++
    if (s.passo > 0) {
      r.foraDoMinimo++
      if (dificil) r.foraNasDificeis++
      if (spf[n] === n) r.primosForaDoMinimo++
    }
    if (s.passo > maior) { maior = s.passo; r.recordes.push({ n, passo: s.passo, x: s.x, y: String(s.y), z: String(s.z) }) }
  }
  r.hist = [...r.hist].sort((a, b) => a[0] - b[0])
  return r
}

// Todas as solucoes de 4/n = 1/x + 1/y + 1/z com x <= y <= z, por forca bruta em x e y.
// Devolve [com x <= y <= z, com x < y < z].
export function todasSolucoes (n) {
  let fraco = 0; let estrito = 0
  for (let x = Math.floor(n / 4) + 1; 4 * x <= 3 * n; x++) {
    // a/b = 4/n - 1/x
    const a = 4 * x - n; const b = n * x
    const yMin = Math.max(x, Math.floor(b / a) + 1)
    for (let y = yMin; a * y <= 2 * b; y++) {
      const num = b * y; const den = a * y - b
      if (den <= 0 || num % den !== 0) continue
      const z = num / den
      if (z < y) continue
      fraco++
      if (x < y && y < z) estrito++
    }
  }
  return [fraco, estrito]
}
