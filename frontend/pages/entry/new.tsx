import { Card, Container, Divider, Paper, Stack, Typography } from '@mui/material'
import { useContext, useMemo, useState } from 'react'
import Title from 'src/common/Title'
import CurrentUserContext from 'src/contexts/currentUserContext'
import UiConfigContext from 'src/contexts/uiConfigContext'
import CreateEntry from 'src/entry/CreateEntry'
import EntryCard from 'src/entry/EntryCard'
import { t } from 'src/i18n'
import { EntryKind, type EntryKindKeys, Roles } from 'types/types'
import { isAuthorisedToCreateUntrustedModel } from 'utils/roles'

export default function NewEntry() {
  const currentUser = useContext(CurrentUserContext)
  const isAuthorised = isAuthorisedToCreateUntrustedModel(currentUser, Roles.UntrustedModel)
  const [createEntryKind, setCreateEntryKind] = useState<EntryKindKeys | undefined>()

  const uiConfig = useContext(UiConfigContext)

  const modelProps = useMemo(
    () =>
      [
        {
          title: t('model'),
          description:
            'Um modelo permite o envio de artefatos e imagens, a criação e a manutenção de uma ficha de modelo e a gestão de permissões de acesso. Use modelos quando houver dados de treino ou quando o modelo vier de uma fonte externa ao Bailo.',
          handleClick: () => setCreateEntryKind(EntryKind.MODEL),
          dataTest: 'createModelButton',
          mostPopular: true,
        },
        {
          title: t('mirroredModel'),
          description:
            'Modelos espelhados são cópias somente leitura importadas de outras implantações do Bailo a partir de um identificador externo. A ficha original é mantida, e detalhes locais podem ser registrados ao lado dela.',
          handleClick: () => setCreateEntryKind(EntryKind.MIRRORED_MODEL),
          disabled: uiConfig.modelMirror.import.enabled === false,
        },
        {
          title: t('untrustedModel'),
          description: uiConfig.untrustedModel.untrustedModelLongDescription,
          handleClick: () => setCreateEntryKind(EntryKind.UNTRUSTED_MODEL),
          disabled: uiConfig.untrustedModel.enabled === false || !isAuthorised,
        },
      ].filter((entryCardProp) => !entryCardProp.disabled),
    [
      uiConfig.modelMirror.import.enabled,
      uiConfig.untrustedModel.enabled,
      uiConfig.untrustedModel.untrustedModelLongDescription,
      isAuthorised,
    ],
  )

  const otherEntryProps = [
    {
      title: t('dataCard'),
      description:
        'Fichas de dados registram e referenciam os dados de treino usados para gerar modelos. Elas podem ser vinculadas a modelos e usadas para anotar locais de armazenamento e informações de conformidade.',
      handleClick: () => setCreateEntryKind(EntryKind.DATA_CARD),
      dataTest: 'createMirroredModel',
    },
  ]

  const newEntryTitle = createEntryKind
    ? `Novo ${
        createEntryKind === EntryKind.MODEL
          ? t('model').toLowerCase()
          : createEntryKind === EntryKind.DATA_CARD
            ? t('dataCard').toLowerCase()
            : createEntryKind === EntryKind.MIRRORED_MODEL
              ? t('mirroredModel').toLowerCase()
              : t('untrustedModel').toLowerCase()
      }`
    : t('newEntry')

  return (
    <>
      <Title text={newEntryTitle} />
      <Container maxWidth='md'>
        {createEntryKind ? (
          <CreateEntry createEntryKind={createEntryKind} onBackClick={() => setCreateEntryKind(undefined)} />
        ) : (
          <Paper sx={{ p: 4, mb: 4 }}>
            <Stack spacing={4}>
              <Card sx={{ p: 2 }}>
                <Typography variant='h6' color='primary' sx={{ fontWeight: 'bold', mb: 2 }}>
                  {t('models')}
                </Typography>
                <Stack spacing={2} divider={<Divider flexItem />}>
                  {modelProps.map((entryCardProp) => (
                    <EntryCard key={entryCardProp.title} {...entryCardProp} />
                  ))}
                </Stack>
              </Card>
              <Card sx={{ p: 2 }}>
                <Typography variant='h6' color='primary' sx={{ fontWeight: 'bold', mb: 2 }}>
                  {t('other')}
                </Typography>
                <Stack spacing={2} divider={<Divider flexItem />}>
                  {otherEntryProps.map((entryCardProp) => (
                    <EntryCard key={entryCardProp.title} {...entryCardProp} />
                  ))}
                </Stack>
              </Card>
            </Stack>
          </Paper>
        )}
      </Container>
    </>
  )
}
