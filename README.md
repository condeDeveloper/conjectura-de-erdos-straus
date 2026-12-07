# A conjectura de Erdős-Straus

Em 1948 Erdős e Straus conjecturaram que, para todo n ≥ 2, a fração 4/n se escreve como soma de três frações unitárias: 4/n = 1/x + 1/y + 1/z, com x, y e z inteiros positivos. Ninguém provou. Aqui cada n de 2 a 10^7 ganha uma solução com o menor x possível, e cada solução é conferida em BigInt, em Node puro, sem dependência nenhuma.

---

## Os quatro achados

**1. Todo n de 2 a 10^7 tem solução, e 99,2% deles já com o menor x que a conta permite.** O menor x possível é floor(n/4) + 1, porque 1/x tem que ser menor que 4/n. Em 9.919.732 dos 9.999.999 valores de n esse x já serve. Para os outros, x precisa andar: 70.912 vezes um passo, 6.307 vezes dois, e assim por diante.

**2. O pior caso até 10^7 é n = 8.803.369, que precisa de x 26 passos acima do mínimo.** A solução com o menor x é

4/8.803.369 = 1/2.200.869 + 1/181.085.300.330 + 1/3.293.760.527.702.370.

O z tem 16 algarismos e passa de 2^53, por isso a conta é em BigInt. Os recordes anteriores são 49 (1 passo), 1.129 (2), 1.201 (5), 21.169 (7) e 118.801 (14).

**3. Depois do 49, todo recorde é um primo numa das seis classes que as identidades de Mordell não resolvem.** As identidades clássicas resolvem todo n fora de n ≡ 1, 121, 169, 289, 361, 529 (mod 840). Os cinco recordes depois do 49 são primos e caem todos nessas seis classes. Nelas, 32,1% dos n precisam de passo; fora delas, só 0,58%.

**4. O número de soluções de cada n bate com a OEIS até n = 1000.** Contando todas as soluções por força bruta, com x ≤ y ≤ z e com x < y < z, as contagens batem com a A192787 e com a A073101 em todo n até 1000. n = 2 tem uma solução (1, 2, 2), n = 5 tem duas, n = 12 tem 21.

---

## As tabelas

Tudo sai de `node ferramentas/medidor.js varredura 7` e está preso em `testes/`.

### Quantos passos x precisa andar acima de floor(n/4) + 1, de n = 2 a 10^7

| passos | n |
| --- | --- |
| 0 | 9.919.732 |
| 1 | 70.912 |
| 2 | 6.307 |
| 3 | 1.238 |
| 4 | 942 |
| 5 | 555 |
| 6 | 91 |
| 7 | 156 |
| 8 | 17 |
| 9 | 23 |
| 10 | 5 |
| 11 | 15 |
| 12 | 1 |
| 13 | 2 |
| 14 | 2 |
| 26 | 1 |

### Os recordes

| n | passos | n mod 840 | 4/n = |
| --- | --- | --- | --- |
| 49 | 1 | 49 | 1/14 + 1/196 + 1/196 |
| 1.129 | 2 | 289 | 1/285 + 1/29.260 + 1/99.103.620 |
| 1.201 | 5 | 361 | 1/306 + 1/15.980 + 1/172.727.820 |
| 21.169 | 7 | 169 | 1/5.300 + 1/3.619.900 + 1/19.157.415.775 |
| 118.801 | 14 | 361 | 1/29.715 + 1/59.834.124 + 1/5.077.395.546.660 |
| 8.803.369 | 26 | 169 | 1/2.200.869 + 1/181.085.300.330 + 1/3.293.760.527.702.370 |

### As classes difíceis até 10^7

| | n | precisam de passo |
| --- | --- | --- |
| nas seis classes mod 840 | 71.429 | 22.959 (32,1%) |
| fora delas | 9.928.570 | 57.308 (0,58%) |

Dos 80.267 n que precisam de passo, 35.750 são primos.

---

## Como funciona

Para cada n, x anda a partir de floor(n/4) + 1. O que sobra, 4/n − 1/x, é uma fração a/b, e a/b = 1/y + 1/z tem solução exatamente quando b² tem um divisor d ≤ b com b + d e b + b²/d divisíveis por a. Isso sai de escrever (a·y − b)(a·z − b) = b². Então y = (b + d)/a e z = (b + b²/d)/a.

`src/erdos.js` fatora n e x por um crivo de menor fator primo, monta os expoentes de b² e percorre os divisores até achar um que sirva. Como todos os divisores são olhados, o primeiro x que funciona é o menor x de todas as soluções de n.

---

## Os juízes

`src/juiz.js` não usa divisores:

- **A força bruta em x e y** tenta todo y possível para cada x e vê se sobra um z inteiro. Até n = 3000, o primeiro x em que ela acha solução é o mesmo da busca por divisores.
- **A soma de frações em BigInt**, reduzida pelo máximo divisor comum, confere que 1/x + 1/y + 1/z é 4/n. Cada solução da varredura passa ainda por um segundo certificado, 4xyz = n(yz + xz + xy), também em BigInt.
- **A OEIS**: `oeis/b192787.txt` e `oeis/b073101.txt`, copiadas sem mexer, contam as soluções de cada n.

---

## O que as medidas me corrigiram

Nada quebrou: a busca por divisores bateu com a força bruta e com a OEIS de primeira.

---

## Como usar

Node 20 ou mais novo. Sem dependência.

```bash
npm test                                      # os leves; pesados.test.js leva ~40 s
node ferramentas/medidor.js varredura 6       # um segundo
node ferramentas/medidor.js varredura 7       # ~25 s
node ferramentas/medidor.js solucoes 30
node exemplos/uso.js
```

```js
import { menorFator, resolve } from 'conjectura-de-erdos-straus'

const spf = menorFator(10000)
resolve(73, spf)      // { x: 20, y: 210n, z: 30660n, passo: 1 }
```

## Os arquivos

- `src/erdos.js`: o crivo de menor fator, a busca por divisores e o certificado.
- `src/juiz.js`: a força bruta, a soma de frações e a leitura da OEIS.
- `src/medidas.js`: a varredura, as classes de Mordell e a contagem de todas as soluções.
- `ferramentas/medidor.js`: imprime as tabelas.
- `testes/`: 11 testes; 10^7 e a contagem até 1000 ficam em `pesados.test.js`.

## Licença

MIT.
