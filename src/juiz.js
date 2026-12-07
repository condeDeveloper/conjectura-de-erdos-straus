// Os juizes: nenhum usa divisores.
//
// 1. Forca bruta em x e y: para cada x a partir de floor(n/4) + 1, tenta todo y possivel e ve se
//    sobra um z inteiro. O primeiro x que tem algum (y, z) e o menor x de verdade.
// 2. A soma de fracoes em BigInt, do jeito da escola: 1/x + 1/y + 1/z reduzida, comparada com 4/n.
// 3. As contagens de solucoes publicadas: A192787 (x <= y <= z) e A073101 (x < y < z).

import { readFileSync } from 'node:fs'

export function menorXForcaBruta (n) {
  for (let x = Math.floor(n / 4) + 1; 4 * x <= 3 * n; x++) {
    const a = 4 * x - n; const b = n * x
    for (let y = Math.max(x, Math.floor(b / a) + 1); a * y <= 2 * b; y++) {
      const den = a * y - b
      if (den > 0 && (b * y) % den === 0) return x
    }
  }
  return 0
}

const mdc = (a, b) => { while (b) [a, b] = [b, a % b]; return a }

export function somaIgual (n, x, y, z) {
  const X = BigInt(x); const Y = BigInt(y); const Z = BigInt(z)
  let num = Y * Z + X * Z + X * Y
  let den = X * Y * Z
  const g = mdc(num, den); num /= g; den /= g
  let a = 4n; let b = BigInt(n)
  const h = mdc(a, b); a /= h; b /= h
  return num === a && den === b
}

export function bfile (nome) {
  return readFileSync(new URL('../oeis/' + nome, import.meta.url), 'utf8').split('\n')
    .filter(l => l.trim() && !l.startsWith('#')).map(l => l.trim().split(/\s+/).map(Number))
}
