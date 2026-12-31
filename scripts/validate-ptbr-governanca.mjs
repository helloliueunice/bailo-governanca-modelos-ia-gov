#!/usr/bin/env node
/**
 * Valida a adaptação PT-BR: licença Apache-2.0, créditos do GCHQ, esquema de ficha
 * de modelo e textos principais da interface.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function read(relativePath) {
  return readFileSync(path.join(root, relativePath), 'utf8')
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

const license = read('LICENSE')
const licenseTxt = read('LICENSE.txt')
assert(license === licenseTxt, 'LICENSE deve ser idêntico a LICENSE.txt')
assert(license.includes('Apache License'), 'LICENSE deve conter a Apache License 2.0')
assert(license.includes('Copyright 2021 GCHQ'), 'LICENSE deve preservar o copyright do GCHQ')

const notice = read('NOTICE')
assert(notice.includes('gchq/Bailo'), 'NOTICE deve creditar gchq/Bailo')
assert(notice.includes('BBSIA'), 'NOTICE deve documentar a adaptação BBSIA')

const readme = read('README.md')
assert(readme.includes('README_pt-BR.md'), 'README.md deve apontar para README_pt-BR.md no topo')

const readmePt = read('README_pt-BR.md')
for (const snippet of [
  'Apache-2.0',
  'LGPD',
  'Docker Compose',
  'ficha_modelo_governanca_publica_pt_br.json',
  'gchq/Bailo',
]) {
  assert(readmePt.includes(snippet), `README_pt-BR.md deve mencionar ${snippet}`)
}

const schema = JSON.parse(read('backend/src/scripts/example_schemas/ficha_modelo_governanca_publica_pt_br.json'))
for (const section of [
  'identificacao',
  'finalidadePublica',
  'dadosTreino',
  'lgpd',
  'avaliacaoViesRisco',
  'supervisaoHumana',
  'revisaoTecnica',
]) {
  assert(schema.properties?.[section], `O esquema PT-BR deve incluir a seção ${section}`)
}

const defaultConfig = read('backend/config/default.cjs')
assert(
  defaultConfig.includes('ficha-modelo-governanca-publica-pt-br-v1'),
  'O esquema PT-BR deve estar registrado em backend/config/default.cjs',
)

assert(read('compose.yaml').includes('name: bailo'), 'compose.yaml deve permanecer disponível para execução local')
assert(read('frontend/pages/_document.tsx').includes("lang='pt-BR'"), 'O documento HTML deve declarar lang=pt-BR')
assert(
  read('frontend/src/i18n/pt-BR.ts').includes("marketplace: 'Catálogo'"),
  'A interface principal deve estar em pt-BR',
)

console.log('Validação PT-BR de governança concluída com sucesso.')
