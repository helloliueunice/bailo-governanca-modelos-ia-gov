import ArrowBack from '@mui/icons-material/ArrowBack'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import FileUpload from '@mui/icons-material/FileUpload'
import FolderCopy from '@mui/icons-material/FolderCopy'
import Gavel from '@mui/icons-material/Gavel'
import Lock from '@mui/icons-material/Lock'
import LockOpen from '@mui/icons-material/LockOpen'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Divider,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from '@mui/material'
import { postEntry, useGetEntryRoles } from 'actions/entry'
import { useRouter } from 'next/router'
import { type SyntheticEvent, useCallback, useContext, useMemo, useState } from 'react'
import Loading from 'src/common/Loading'
import CurrentUserContext from 'src/contexts/currentUserContext'
import UiConfigContext from 'src/contexts/uiConfigContext'
import EntryDescriptionInput from 'src/entry/EntryDescriptionInput'
import EntryNameInput from 'src/entry/EntryNameInput'
import EntryOrganisationInput from 'src/entry/EntryOrganisationInput'
import EntryAccessInput from 'src/entry/settings/EntryAccessInput'
import SourceModelInput from 'src/entry/SourceModelInput'
import ErrorWrapper from 'src/errors/ErrorWrapper'
import { t } from 'src/i18n'
import Link from 'src/Link'
import MessageAlert from 'src/MessageAlert'
import TagSelector from 'src/MuiForms/TagSelector'
import {
  type CollaboratorEntry,
  EntityKind,
  type EntryForm,
  EntryKind,
  type EntryKindKeys,
  EntryKindLabel,
  EntryVisibility,
} from 'types/types'
import { getErrorMessage } from 'utils/fetcher'

type CreateEntryProps = {
  createEntryKind: EntryKindKeys
  onBackClick: () => void
}

export default function CreateEntry({ createEntryKind, onBackClick }: CreateEntryProps) {
  const router = useRouter()

  const uiConfig = useContext(UiConfigContext)
  const currentUser = useContext(CurrentUserContext)

  const [name, setName] = useState('')
  const [sourceModelId, setSourceModelId] = useState('')
  const [description, setDescription] = useState('')
  const [organisation, setOrganisation] = useState<string>('')
  const [visibility, setVisibility] = useState<EntryForm['visibility']>(
    createEntryKind !== EntryKind.UNTRUSTED_MODEL ? EntryVisibility.Public : EntryVisibility.Private,
  )
  const { entryRoles, isEntryRolesLoading, isEntryRolesError } = useGetEntryRoles()
  const [collaborators, setCollaborators] = useState<CollaboratorEntry[]>([
    { entity: `${EntityKind.USER}:${currentUser.dn}`, roles: ['owner'] },
  ])
  const [ungovernedAccess, setUngovernedAccess] = useState(false)
  const [allowTemplating, setAllowTemplating] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [tags, setTags] = useState<string[]>([])

  const isFormValid = useMemo(
    () => name && description && (sourceModelId || createEntryKind !== EntryKind.MIRRORED_MODEL),
    [name, description, createEntryKind, sourceModelId],
  )

  const handleCollaboratorsChange = useCallback((updatedCollaborators: CollaboratorEntry[]) => {
    setCollaborators(updatedCollaborators)
  }, [])

  const entryKindForRedirect = useMemo(() => {
    return createEntryKind === EntryKind.MODEL ||
      createEntryKind === EntryKind.MIRRORED_MODEL ||
      createEntryKind === EntryKind.UNTRUSTED_MODEL
      ? EntryKind.MODEL
      : createEntryKind
  }, [createEntryKind])

  const createEntryKindShortDescription = useMemo(() => {
    switch (createEntryKind) {
      case EntryKind.MODEL:
        return 'Um repositório de modelo contém todos os arquivos, o histórico e as informações associadas a um modelo.'
      case EntryKind.MIRRORED_MODEL:
        return 'Um modelo espelhado contém uma cópia somente leitura importada de outra implantação do Bailo, com detalhes locais registrados ao lado da ficha importada.'
      case EntryKind.UNTRUSTED_MODEL:
        return uiConfig.untrustedModel.untrustedModelShortDescription
      case EntryKind.DATA_CARD:
        return 'Uma ficha de dados registra e referencia os dados de treino usados para gerar modelos, incluindo local de armazenamento e informações de conformidade.'
      default:
        return `Criar um novo ${EntryKindLabel[createEntryKind]}.`
    }
  }, [createEntryKind, uiConfig.untrustedModel.untrustedModelShortDescription])

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setErrorMessage('')

    const formData: EntryForm = {
      name,
      kind: createEntryKind,
      description,
      organisation,
      visibility,
      collaborators,
      tags,
      settings: {
        ungovernedAccess,
        allowTemplating,
        mirror: {
          sourceModelId,
        },
      },
    }
    const response = await postEntry(formData)

    if (!response.ok) {
      setErrorMessage(await getErrorMessage(response))
      setLoading(false)
    } else {
      const data = await response.json()
      router.push(`/${entryKindForRedirect}/${data.model.id}`)
    }
  }

  const privateLabel = useMemo(() => {
    return (
      <Stack
        direction='row'
        spacing={1}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Lock />
        <Stack sx={{ my: 1 }}>
          <Typography
            sx={{
              fontWeight: 'bold',
            }}
          >
            Privado
          </Typography>
          <Typography variant='caption'>
            {`Somente pessoas nomeadas poderão ver este ${EntryKindLabel[createEntryKind]}`}
          </Typography>
        </Stack>
      </Stack>
    )
  }, [createEntryKind])

  const publicLabel = useMemo(() => {
    return (
      <Stack
        direction='row'
        spacing={1}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <LockOpen />
        <Stack sx={{ my: 1 }}>
          <Typography
            sx={{
              fontWeight: 'bold',
            }}
          >
            Público
          </Typography>
          <Typography variant='caption'>
            {`Qualquer usuário autorizado poderá ver este ${EntryKindLabel[createEntryKind]}`}
          </Typography>
        </Stack>
      </Stack>
    )
  }, [createEntryKind])

  const allowTemplatingLabel = useMemo(() => {
    return (
      <Stack
        direction='row'
        spacing={1}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <FolderCopy />
        <Stack sx={{ my: 1 }}>
          <Typography
            sx={{
              fontWeight: 'bold',
            }}
          >
            Uso como modelo
          </Typography>
          <Typography variant='caption'>
            {`Permitir o uso deste registro como modelo para outro ${EntryKindLabel[createEntryKind]}`}
          </Typography>
        </Stack>
      </Stack>
    )
  }, [createEntryKind])

  const ungovernedAccessLabel = useMemo(() => {
    return (
      <Stack
        direction='row'
        spacing={1}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Gavel />
        <Stack sx={{ my: 1 }}>
          <Typography
            sx={{
              fontWeight: 'bold',
            }}
          >
            Pedidos de acesso sem governança
          </Typography>
          <Typography variant='caption'>
            {`Permitir que usuários solicitem acesso sem autorização dos responsáveis pelo ${EntryKindLabel[createEntryKind]}`}
          </Typography>
        </Stack>
      </Stack>
    )
  }, [createEntryKind])

  if (isEntryRolesError) {
    return <ErrorWrapper message={isEntryRolesError.info.message} />
  }

  return (
    <>
      <Paper sx={{ p: 4, mb: 4 }}>
        <Stack spacing={1}>
          <Button sx={{ width: 'fit-content' }} startIcon={<ArrowBack />} onClick={() => onBackClick()}>
            {t('back')}
          </Button>
          <Stack
            spacing={2}
            sx={{
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant='h6' component='h1' color='primary'>
              {`Criar ${EntryKindLabel[createEntryKind]}`}
            </Typography>
            <FileUpload color='primary' fontSize='large' />
            <Typography>{createEntryKindShortDescription}</Typography>
          </Stack>
        </Stack>
        <Box component='form' sx={{ mt: 4 }} onSubmit={handleSubmit}>
          <Stack divider={<Divider orientation='vertical' flexItem />} spacing={2}>
            <>
              <Typography component='h2' variant='h6'>
                {t('overview')}
              </Typography>
              <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
                <Box sx={{ width: '100%' }}>
                  <EntryNameInput autoFocus value={name} kind={createEntryKind} onChange={(value) => setName(value)} />
                </Box>
                <Box sx={{ width: '100%' }}>
                  <EntryOrganisationInput value={organisation} onChange={(value) => setOrganisation(value)} />
                </Box>
                {createEntryKind === EntryKind.MIRRORED_MODEL && (
                  <Box sx={{ width: '100%' }}>
                    <SourceModelInput onChange={(value) => setSourceModelId(value)} value={sourceModelId} />
                  </Box>
                )}
              </Stack>
              <EntryDescriptionInput value={description} onChange={(value) => setDescription(value)} />
            </>
            <Divider />
            <>
              <Typography component='h3' variant='h6'>
                Controle de acesso
              </Typography>
              {createEntryKind === EntryKind.UNTRUSTED_MODEL && (
                <Typography color='warning'>Modelos não confiáveis só podem ser privados.</Typography>
              )}
              {createEntryKind !== EntryKind.UNTRUSTED_MODEL && (
                <RadioGroup
                  defaultValue='public'
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value as EntryForm['visibility'])}
                >
                  <FormControlLabel
                    value='public'
                    control={<Radio />}
                    label={publicLabel}
                    data-test='publicButtonSelector'
                  />
                  <FormControlLabel
                    value='private'
                    control={<Radio />}
                    label={privateLabel}
                    data-test='privateButtonSelector'
                  />
                </RadioGroup>
              )}
            </>
            <Accordion sx={{ borderTop: 'none' }}>
              <AccordionSummary
                sx={{ pl: 0 }}
                expandIcon={<ExpandMoreIcon />}
                aria-controls='panel1-content'
                id='panel1-header'
              >
                <Typography component='h3' variant='h6'>
                  Avançado (opcional)
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack spacing={2} divider={<Divider flexItem />}>
                  <Box>
                    <Typography variant='h6' component='h2'>
                      Gerenciar lista de acesso
                    </Typography>
                    <Typography variant='caption'>
                      Observe que somente{' '}
                      <Link href='/docs/getting-started/core-concepts#system-roles' target='_blank'>
                        papéis de sistema
                      </Link>{' '}
                      podem ser adicionados nesta etapa. Os papéis de revisão devem ser incluídos depois que um esquema
                      for selecionado.
                    </Typography>
                    <Box sx={{ my: 1 }}>
                      {isEntryRolesLoading ? (
                        <Loading />
                      ) : (
                        <EntryAccessInput
                          initialUsers={collaborators}
                          onChange={handleCollaboratorsChange}
                          entryKind={createEntryKind}
                          entryRoles={entryRoles}
                        />
                      )}
                    </Box>
                  </Box>
                  <Stack spacing={2}>
                    <Typography variant='h6' component='h2'>
                      Etiquetas
                    </Typography>
                    <TagSelector
                      onChange={(newTags) => setTags(newTags)}
                      value={tags}
                      label=''
                      id='entry-tag-selector'
                      editable
                    />
                  </Stack>
                  {createEntryKind !== EntryKind.UNTRUSTED_MODEL && (
                    <Stack spacing={2}>
                      <Typography variant='h6' component='h2'>
                        Configurações adicionais
                      </Typography>
                      <FormControlLabel
                        control={
                          <Switch
                            onChange={(e) => setUngovernedAccess(e.target.checked)}
                            checked={ungovernedAccess}
                            size='small'
                          />
                        }
                        label={ungovernedAccessLabel}
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            onChange={(event) => setAllowTemplating(event.target.checked)}
                            checked={allowTemplating}
                            size='small'
                          />
                        }
                        label={allowTemplatingLabel}
                      />
                    </Stack>
                  )}
                </Stack>
              </AccordionDetails>
            </Accordion>
            <Box sx={{ textAlign: 'right' }}>
              <Tooltip title={!isFormValid ? 'Preencha todos os campos obrigatórios' : ''}>
                <span>
                  <Button
                    variant='contained'
                    disabled={!isFormValid}
                    type='submit'
                    data-test='createEntryButton'
                    loading={loading}
                    startIcon={<FileUpload />}
                  >
                    {`Criar ${EntryKindLabel[createEntryKind]}`}
                  </Button>
                </span>
              </Tooltip>
              <MessageAlert message={errorMessage} severity='error' />
            </Box>
          </Stack>
        </Box>
      </Paper>
    </>
  )
}
