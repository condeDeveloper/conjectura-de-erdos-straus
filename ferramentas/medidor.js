// Imprime as tabelas do README. Uso:
//   node ferramentas/medidor.js varredura 7      todo n ate 10^7 (~25 s)
//   node ferramentas/medidor.js solucoes 30      quantas solucoes cada n tem, por forca bruta
import { varredura, todasSolucoes } from '../src/medidas.js'

const [qual = 'varredura', arg = '6'] = process.argv.slice(2)
const t = Date.now()
const br = n => n.toLocaleString('pt-BR')
if (qual === 'varredura') {
  const r = varredura(10 ** Number(arg))
  console.log('resolvidos:', br(r.resolvidos), '| falhas:', r.falhas.length)
  console.log('passo | quantos n:', r.hist.map(([p, c]) => p + ':' + br(c)).join('  '))
  console.log('recordes do passo:')
  for (const x of r.recordes) console.log('  n =', br(x.n), '| passo', x.passo, '| 4/n = 1/' + x.x + ' + 1/' + x.y + ' + 1/' + x.z)
  console.log('nas classes dificeis:', br(r.nasDificeis), '| fora do menor x:', br(r.foraDoMinimo), '| destes, nas dificeis:', br(r.foraNasDificeis), '| primos:', br(r.primosForaDoMinimo))
} else if (qual === 'solucoes') {
  const N = Number(arg)
  const l = []
  for (let n = 1; n <= N; n++) l.push(n + ':' + todasSolucoes(n).join('/'))
  console.log(l.join('  '))
} else {
  console.log('tabela desconhecida:', qual); process.exit(1)
}
console.log('(' + ((Date.now() - t) / 1000).toFixed(1) + ' s)')
