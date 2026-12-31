# Bailo — governança de modelos de IA na gestão pública brasileira

Documentação em português do Brasil desta adaptação. A documentação original em inglês permanece em
[README.md](README.md).

## O que é esta adaptação

Este repositório importa o código oficial mais recente do [Bailo](https://github.com/gchq/Bailo) (`gchq/Bailo`, branch
`main`) e o adapta para **português do Brasil (pt-BR)**, com foco na governança de modelos de IA/ML na administração
pública brasileira.

A adaptação destina-se a equipes de TI e de governança de IA, no contexto da **BBSIA** e da **LIIA-Enap**. Ela **não**
substitui o projeto original: o Bailo continua sendo software do GCHQ, e esta cópia documenta com clareza a origem
upstream.

Código upstream importado: `gchq/Bailo` no commit `15f4931ab53ecd62dd7665832695891293574897` (branch padrão `main`).

## O que o Bailo faz

O Bailo é uma plataforma aberta para gerenciar o ciclo de vida de modelos de aprendizado de máquina. Em um órgão
público, isso cobre:

- **Registro** de modelos, fichas de modelo (_model cards_), fichas de dados e artefatos (arquivos e imagens de
  contêiner).
- **Revisão** por papéis definidos, com fluxo de aprovação de versões e de pedidos de acesso.
- **Conformidade**, incluindo esquemas de perguntas, estados do modelo e avaliações de implantação.
- **Ciclo de vida**, do desenvolvimento à produção, com histórico, comparação de fichas e rastreabilidade.

A interface principal desta adaptação está em português do Brasil. Os documentos de apoio upstream (páginas MDX e parte
da API) permanecem no idioma original para preservar o vínculo com o projeto GCHQ.

## Licença e créditos

- A licença é a **Apache-2.0**. Os arquivos [`LICENSE`](LICENSE) e [`LICENSE.txt`](LICENSE.txt) são o texto integral da
  licença, idênticos ao upstream.
- O copyright original **Copyright 2021 GCHQ** e os avisos do Bailo foram preservados.
- O arquivo [`NOTICE`](NOTICE) registra que esta é uma adaptação PT-BR baseada em `gchq/Bailo`.
- Qualquer redistribuição deve manter a licença Apache-2.0, os avisos de copyright e os créditos do GCHQ.

## Instalação e execução local com Docker Compose

A configuração padrão já permite subir o ambiente local para avaliação por equipes de TI e governança.

### Requisitos

- [Node.js 26](https://nodejs.org/)
- [Docker / Docker Compose](https://www.docker.com/get-started/), ou Podman 5.x com um provedor de Compose

### Subir o ambiente

```bash
git clone https://github.com/helloliueunice/bailo-governanca-modelos-ia-gov.git
cd bailo-governanca-modelos-ia-gov
npm install
npm run certs

# Constrói as imagens. No Podman, omita --parallel.
docker compose build --parallel

# Sobe a instância de desenvolvimento.
docker compose up -d
```

A aplicação fica disponível em [http://localhost:8080](http://localhost:8080). Na primeira execução, a inicialização
pode levar até cerca de 30 segundos.

Para encerrar:

```bash
docker compose down
```

O Compose de desenvolvimento monta o código local, expõe o MongoDB e publica a interface pela porta `8080` (variável
`EXTERNAL_PORT` em `.env`). Não é necessário configurar segredos externos do upstream para essa avaliação local.

Há também um `Dockerfile.standalone` para uma execução monolítica de demonstração, inadequada para produção:

```bash
docker build -t "bailo:standalone" -f ./Dockerfile.standalone --build-context python=./lib/python .
docker run --name bailo -p 8080:8080 -d bailo:standalone
```

## Como carregar o esquema PT-BR de governança pública

O esquema de ficha de modelo em português do Brasil está em:

[`backend/src/scripts/example_schemas/ficha_modelo_governanca_publica_pt_br.json`](backend/src/scripts/example_schemas/ficha_modelo_governanca_publica_pt_br.json)

Ele já vem registrado na configuração padrão do backend (`backend/config/default.cjs`) com o identificador:

`ficha-modelo-governanca-publica-pt-br-v1`

Nome exibido: **Ficha de Modelo — Governança Pública (pt-BR) v1**.

Ao criar um modelo e escolher o esquema da ficha, selecione esse item na lista de esquemas ativos. O esquema cobre:

1. **Identificação** do modelo e do órgão responsável
2. **Finalidade pública**, uso pretendido, público afetado e usos vedados
3. **Dados de treino**, origem, qualidade e vínculo com fichas de dados
4. **LGPD**, hipótese legal, dados sensíveis, retenção, RIPD e atendimento ao titular
5. **Avaliação de viés e risco**, métricas, classificação de risco e mitigação
6. **Supervisão humana**, contestação, intervenção e monitoramento
7. **Revisão técnica**, parecer, segurança dos artefatos e próxima revisão

O esquema mínimo original em inglês (`minimal-general-v10`) permanece disponível para compatibilidade com os testes e
exemplos upstream.

Para carregar o JSON manualmente em outra instância:

1. Autentique-se como administrador.
2. Abra **Painel administrativo > Lista de esquemas**.
3. Crie um esquema do tipo ficha de modelo e envie o arquivo JSON acima.

## Cuidados de LGPD

O Bailo armazena metadados de modelos, fichas, usuários, pedidos de acesso e artefatos. Em um órgão público brasileiro:

- Não registre dados pessoais desnecessários nas fichas, descrições ou arquivos de exemplo.
- Quando o modelo tratar dados pessoais, preencha a seção **LGPD** da ficha PT-BR, inclusive hipótese legal,
  minimização, retenção e canal do encarregado.
- Dados pessoais sensíveis exigem avaliação específica e, quando cabível, Relatório de Impacto à Proteção de Dados
  Pessoais (RIPD).
- Pedidos de acesso e revisões devem observar necessidade, finalidade e controle de acesso.
- Ambientes de avaliação local usam credenciais de desenvolvimento (`bailoadmin`). Não reutilize essas credenciais em
  produção.
- A decisão automatizada com efeito sobre pessoas deve registrar supervisão humana e possibilidade de contestação.

Esta adaptação **não** substitui parecer jurídico, do encarregado de dados nem da autoridade de governança do órgão.

## Testes da adaptação

```bash
# Validação dos arquivos da adaptação PT-BR
npm run test:ptbr

# Testes do esquema e da internacionalização
npm --prefix ./backend/ exec -- vitest run --coverage.enabled=false test/scripts/fichaModeloGovernancaPublica.spec.ts
npm --prefix ./frontend/ exec -- vitest run test/i18n/pt-BR.spec.ts
```

Os workflows do GitHub Actions desta adaptação não dependem de segredos externos do upstream (PyPI, GitHub Pages ou
política de PRs do GCHQ).

## Referências

- Projeto original: [https://github.com/gchq/Bailo](https://github.com/gchq/Bailo)
- Licença: [Apache-2.0](LICENSE)
- Lei nº 13.709/2018 (LGPD)
