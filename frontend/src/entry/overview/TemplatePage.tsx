import Add from '@mui/icons-material/Add'
import PostAdd from '@mui/icons-material/PostAdd'
import { Box, Button, Card, Divider, Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import EmptyBlob from 'src/common/EmptyBlob'
import Restricted from 'src/common/Restricted'
import { t } from 'src/i18n'
import Link from 'src/Link'
import { EntryCardKindLabel, type EntryInterface, EntryKind } from 'types/types'
import { entryKindForRedirect } from 'utils/routerUtils'

type TemplatePageProps = {
  entry: EntryInterface
}

export default function TemplatePage({ entry }: TemplatePageProps) {
  const entryCardDescription = useMemo(() => {
    switch (entry.kind) {
      case EntryKind.MODEL:
      case EntryKind.UNTRUSTED_MODEL:
        return 'As fichas de modelo ajudam a garantir que os modelos sejam éticos, seguros e eficazes. A ficha de modelo é um documento vivo que evolui junto com o modelo e o código associado.'
      case EntryKind.DATA_CARD:
        return 'As fichas de dados registram e referenciam os dados de treino usados para gerar modelos. Elas podem ser vinculadas a modelos e usadas para anotar locais de armazenamento e informações de conformidade.'
      default:
        return ''
    }
  }, [entry.kind])

  return (
    <Restricted
      action='editEntry'
      fallback={
        <Box sx={{ mt: 4 }}>
          <EmptyBlob text={`Nenhum esquema foi definido para esta ${EntryCardKindLabel[entry.kind]}`} />
        </Box>
      }
    >
      <Box sx={{ maxWidth: 'md', mx: 'auto', my: 4 }}>
        <Stack
          spacing={4}
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Typography component='h2' variant='h6' color='primary' data-test='createEntryCardOverview'>
            {`Criar ${EntryCardKindLabel[entry.kind]}`}
          </Typography>
          <PostAdd fontSize='large' color='primary' />
          <Typography variant='body1'>{entryCardDescription}</Typography>
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            spacing={4}
            divider={<Divider orientation='vertical' flexItem />}
            sx={{
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Card
              sx={{
                width: '300px',
                p: 2,
              }}
            >
              <Stack spacing={2}>
                <Typography component='h3' variant='h6' color='primary'>
                  {t('createFromSchema')}
                </Typography>
                <Typography>
                  {`Criar ${EntryCardKindLabel[entry.kind]} do zero usando um esquema predefinido.`}
                </Typography>
                <Button
                  href={`/${entryKindForRedirect(entry.kind)}/${entry.id}/schema`}
                  LinkComponent={Link}
                  variant='contained'
                  sx={{ width: '100%' }}
                  data-test='createSchemaFromScratchButton'
                  disabled={!!entry.settings.mirror?.sourceModelId}
                  startIcon={<Add />}
                >
                  {t('create')}
                </Button>
              </Stack>
            </Card>
            {entry.kind === EntryKind.MODEL && (
              <Card
                sx={{
                  width: '300px',
                  p: 2,
                }}
              >
                <Stack spacing={2}>
                  <Typography component='h3' variant='h6' color='primary'>
                    {t('createFromTemplate')}
                  </Typography>
                  <Typography>Criar uma ficha de modelo usando um modelo existente como referência.</Typography>
                  <Button
                    sx={{ width: '100%' }}
                    variant='contained'
                    href={`/${entryKindForRedirect(entry.kind)}/${entry.id}/template`}
                    LinkComponent={Link}
                    disabled={!!entry.settings.mirror?.sourceModelId}
                    startIcon={<Add />}
                  >
                    {t('create')}
                  </Button>
                </Stack>
              </Card>
            )}
          </Stack>
        </Stack>
      </Box>
    </Restricted>
  )
}
