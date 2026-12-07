// node exemplos/uso.js
import { menorFator, resolve } from '../src/index.js'

const spf = menorFator(200000)
for (const n of [5, 49, 73, 1129, 21169, 118801]) {
  const s = resolve(n, spf)
  console.log(`4/${n} = 1/${s.x} + 1/${s.y} + 1/${s.z}   (x passou ${s.passo} do menor possivel)`)
}
