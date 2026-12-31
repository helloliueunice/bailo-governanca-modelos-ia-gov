import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { type Schema, Validator } from 'jsonschema'
import { describe, expect, test } from 'vitest'

const currentDir = path.dirname(fileURLToPath(import.meta.url))
const schemaPath = path.resolve(
  currentDir,
  '../../src/scripts/example_schemas/ficha_modelo_governanca_publica_pt_br.json',
)
const defaultConfigPath = path.resolve(currentDir, '../../config/default.cjs')

const requiredSections = [
  'identificacao',
  'finalidadePublica',
  'dadosTreino',
  'lgpd',
  'avaliacaoViesRisco',
  'supervisaoHumana',
  'revisaoTecnica',
] as const

describe('ficha de modelo PT-BR para governança pública', () => {
  const schema = JSON.parse(readFileSync(schemaPath, 'utf8')) as Schema & {
    $schema: string
    title: string
    properties: Record<string, { title?: string; properties?: Record<string, unknown> }>
    required: string[]
  }

  test('é um JSON Schema draft-07 com as seções obrigatórias de governança', () => {
    expect(schema.$schema).toBe('http://json-schema.org/draft-07/schema#')
    expect(schema.title).toMatch(/Ficha de Modelo/)
    for (const section of requiredSections) {
      expect(schema.properties[section]).toBeDefined()
      expect(schema.properties[section].title).toBeTruthy()
    }
    expect(schema.required).toEqual(
      expect.arrayContaining(['identificacao', 'finalidadePublica', 'dadosTreino', 'lgpd']),
    )
  })

  test('cobre finalidade pública, LGPD, viés, supervisão humana e revisão técnica', () => {
    expect(schema.properties.finalidadePublica.properties).toHaveProperty('problemaPublico')
    expect(schema.properties.dadosTreino.properties).toHaveProperty('origemDados')
    expect(schema.properties.lgpd.properties).toHaveProperty('hipoteseLegal')
    expect(schema.properties.avaliacaoViesRisco.properties).toHaveProperty('avaliacaoVies')
    expect(schema.properties.supervisaoHumana.properties).toHaveProperty('haSupervisaoHumana')
    expect(schema.properties.revisaoTecnica.properties).toHaveProperty('parecerRevisao')
  })

  test('aceita uma ficha mínima válida e rejeita conteúdo incompleto', () => {
    const validator = new Validator()
    const validCard = {
      identificacao: {
        nomeModelo: 'Classificador de atendimento',
        orgaoResponsavel: 'Ministério Exemplo',
      },
      finalidadePublica: {
        problemaPublico: 'Apoiar a triagem de solicitações de serviço público.',
      },
      dadosTreino: {
        origemDados: 'Base administrativa interna anonimizada.',
      },
      lgpd: {
        trataDadosPessoais: true,
      },
    }

    expect(validator.validate(validCard, schema).valid).toBe(true)
    expect(validator.validate({ identificacao: { nomeModelo: 'Sem órgão' } }, schema).valid).toBe(false)
  })

  test('está registrado como esquema padrão no backend', () => {
    const defaultConfig = readFileSync(defaultConfigPath, 'utf8')
    expect(defaultConfig).toContain('ficha-modelo-governanca-publica-pt-br-v1')
    expect(defaultConfig).toContain('ficha_modelo_governanca_publica_pt_br.json')
  })
})
