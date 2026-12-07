// A conjectura de Erdos-Straus (1948): para todo n >= 2, 4/n = 1/x + 1/y + 1/z com x, y, z inteiros
// positivos.
//
// Para cada n, x anda a partir do menor possivel, floor(n/4) + 1. Sobra 4/n - 1/x = a/b (fracao
// reduzida), e a/b = 1/y + 1/z tem solucao exatamente quando existe um divisor d de b^2 com
// d <= b, b + d divisivel por a e b + b^2/d divisivel por a: basta escrever (a*y - b)(a*z - b) = b^2.
// Entao y = (b + d)/a e z = (b + b^2/d)/a. Como todos os divisores sao olhados, o primeiro x que
// funciona e o MENOR x de todas as solucoes de n.

export function menorFator (N) {
  const spf = new Uint32Array(N + 1)
  for (let i = 2; i <= N; i++) {
    if (spf[i]) continue
    for (let j = i; j <= N; j += i) if (!spf[j]) spf[j] = i
  }
  return spf
}

const mdc = (a, b) => { while (b) [a, b] = [b, a % b]; return a }

function fatora (m, spf, f) {
  while (m > 1) {
    const p = spf[m]
    let e = 0
    while (m % p === 0) { m /= p; e++ }
    f.set(p, (f.get(p) || 0) + e)
  }
}

// Procura d | b^2 com d <= b e as duas divisibilidades; devolve [y, z] em BigInt ou null.
function doisInversos (a, b, fb) {
  if (a === 1) return [BigInt(2 * b), BigInt(2 * b)]
  const ps = [...fb.keys()]
  const es = ps.map(p => 2 * fb.get(p))
  const B = BigInt(b); const A = BigInt(a)
  let achado = null
  const anda = (i, d) => {
    if (achado || d > b) return
    if (i === ps.length) {
      if ((b + d) % a !== 0) return
      const e = B * B / BigInt(d)
      if ((B + e) % A !== 0n) return
      achado = [BigInt((b + d) / a), (B + e) / A]
      return
    }
    let pot = 1
    for (let k = 0; k <= es[i] && d * pot <= b; k++, pot *= ps[i]) anda(i + 1, d * pot)
  }
  anda(0, 1)
  return achado
}

// A solucao com o menor x para n, com o spf feito ate pelo menos n.
export function resolve (n, spf) {
  for (let x = Math.floor(n / 4) + 1; x <= n; x++) {
    let a = 4 * x - n; let b = n * x
    const g = mdc(a, b); a /= g; b /= g
    const fb = new Map()
    // b = n*x/g: fatora n e x e tira os fatores de g
    fatora(n, spf, fb); fatora(x, spf, fb)
    let gg = g
    while (gg > 1) { const p = spf[gg]; gg /= p; fb.set(p, fb.get(p) - 1); if (!fb.get(p)) fb.delete(p) }
    const yz = doisInversos(a, b, fb)
    if (yz) return { x, y: yz[0], z: yz[1], passo: x - (Math.floor(n / 4) + 1) }
  }
  return null
}

// O certificado: 4xyz = n(yz + xz + xy), em BigInt.
export function confere (n, s) {
  const X = BigInt(s.x); const N = BigInt(n)
  return 4n * X * s.y * s.z === N * (s.y * s.z + X * s.z + X * s.y)
}
