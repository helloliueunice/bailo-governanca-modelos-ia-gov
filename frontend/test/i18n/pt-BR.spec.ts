import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { ptBR, t } from '../../src/i18n'

const frontendRoot = path.resolve(__dirname, '../..')

function readFrontendFile(relativePath: string) {
  return readFileSync(path.join(frontendRoot, relativePath), 'utf8')
}

describe('internacionalização pt-BR da interface principal', () => {
  it('expõe textos em português do Brasil para a navegação e o catálogo', () => {
    expect(t('marketplace')).toBe('Catálogo')
    expect(t('reviews')).toBe('Revisões')
    expect(t('create')).toBe('Criar')
    expect(t('settings')).toBe('Configurações')
    expect(t('signOut')).toBe('Sair')
    expect(ptBR.language).toBe('pt-BR')
  })

  it('não deixa chaves vazias no dicionário pt-BR', () => {
    for (const [key, value] of Object.entries(ptBR)) {
      expect(value, key).toBeTruthy()
    }
  })

  it('aplica pt-BR no documento, nas datas e nas páginas principais', () => {
    expect(readFrontendFile('pages/_document.tsx')).toContain("lang='pt-BR'")
    expect(readFrontendFile('pages/_app.tsx')).toContain("adapterLocale='pt-br'")
    expect(readFrontendFile('src/dayjsConfig.ts')).toContain("dayjs.locale('pt-br')")
    expect(readFrontendFile('src/wrapper/SideNavigation.tsx')).toContain("t('marketplace')")
    expect(readFrontendFile('src/wrapper/TopNavigation.tsx')).toContain("t('signOut')")
    expect(readFrontendFile('pages/index.tsx')).toContain("t('marketplace')")
    expect(readFrontendFile('pages/review.tsx')).toContain("t('yourReviews')")
    expect(readFrontendFile('pages/admin.tsx')).toContain("t('adminPanel')")
    expect(readFrontendFile('pages/entry/new.tsx')).toContain("t('model')")
  })
})
