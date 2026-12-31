import { Alert, Typography } from '@mui/material'
import { useGetModel } from 'actions/entry'
import { useRouter } from 'next/router'
import { useContext, useMemo } from 'react'
import Loading from 'src/common/Loading'
import PageWithTabs, { type PageTab } from 'src/common/PageWithTabs'
import Title from 'src/common/Title'
import UiConfigContext from 'src/contexts/uiConfigContext'
import UserPermissionsContext from 'src/contexts/userPermissionsContext'
import AccessRequests from 'src/entry/model/AccessRequests'
import DeploymentAssessments from 'src/entry/model/DeploymentAssessments'
import InferenceServices from 'src/entry/model/InferenceServices'
import SourceModelIdField from 'src/entry/model/mirroredModels/SourceModelIdField'
import ModelFileManagement from 'src/entry/model/ModelFileManagement'
import ModelImages from 'src/entry/model/ModelImages'
import Releases from 'src/entry/model/Releases'
import Overview from 'src/entry/Overview'
import Settings from 'src/entry/settings/Settings'
import MultipleErrorWrapper from 'src/errors/MultipleErrorWrapper'
import { t } from 'src/i18n'
import MessageAlert from 'src/MessageAlert'
import { EntryKind, EntryVisibility } from 'types/types'

export default function Model() {
  const router = useRouter()
  const { modelId: entryId }: { modelId?: string } = router.query
  const { entry, isEntryLoading, isEntryError, mutateEntry } = useGetModel(entryId)
  const uiConfig = useContext(UiConfigContext)

  const { userPermissions } = useContext(UserPermissionsContext)

  const settingsPermission = useMemo(() => userPermissions['editEntry'], [userPermissions])

  const tabs: PageTab[] = useMemo(
    () =>
      entry
        ? [
            {
              title: t('overview'),
              path: 'overview',
              view: <Overview entry={entry} mutateEntry={mutateEntry} />,
            },
            {
              title: t('releases'),
              path: 'releases',
              view: <Releases model={entry} readOnly={entry.kind === EntryKind.MIRRORED_MODEL} />,
              disabled: !entry.card,
              disabledText: 'Selecione um esquema para ver esta aba.',
            },
            {
              title: t('accessRequests'),
              path: 'access',
              view: <AccessRequests model={entry} />,
              datatest: 'accessRequestTab',
              disabled: !entry.card || entry.kind === EntryKind.UNTRUSTED_MODEL,
              disabledText:
                entry.kind === EntryKind.UNTRUSTED_MODEL
                  ? 'Pedidos de acesso não estão disponíveis para modelos não confiáveis.'
                  : 'Selecione um esquema para ver esta aba.',
            },
            {
              title: t('deploymentAssessments'),
              path: 'deployments',
              view: <DeploymentAssessments model={entry} />,
              datatest: 'deploymentAssessmentsTab',
              disabled:
                entry.visibility === EntryVisibility.Private ||
                (uiConfig.deploymentAssessments.deployableModelState !== null &&
                  entry.state !== uiConfig.deploymentAssessments.deployableModelState),
              disabledText:
                entry.visibility === EntryVisibility.Private
                  ? 'Avaliações de implantação não estão disponíveis para modelos privados.'
                  : uiConfig.deploymentAssessments.deployableModelState !== null
                    ? `O estado deste modelo deve ser ${uiConfig.deploymentAssessments.deployableModelState} para que ele possa ser incluído em avaliações de implantação.`
                    : undefined,
            },
            {
              title: t('registry'),
              path: 'registry',
              disabled: entry.kind === EntryKind.UNTRUSTED_MODEL,
              disabledText: 'O registro não está disponível para modelos não confiáveis.',
              view: <ModelImages model={entry} readOnly={entry.kind === EntryKind.MIRRORED_MODEL} />,
            },
            {
              title: t('fileManagement'),
              path: 'files',
              view: <ModelFileManagement model={entry} />,
            },
            {
              title: t('inferencing'),
              path: 'inferencing',
              view: <InferenceServices model={entry} />,
              hidden: !uiConfig.inference.enabled,
            },
            {
              title: t('settings'),
              path: 'settings',
              datatest: 'settingsTab',
              disabled: !settingsPermission.hasPermission,
              disabledText: settingsPermission.info,
              view: <Settings entry={entry} mutateEntry={mutateEntry} />,
            },
          ]
        : [],
    [entry, uiConfig, settingsPermission.hasPermission, settingsPermission.info, mutateEntry],
  )

  function requestAccess() {
    router.push(`/model/${entryId}/access-request/schema`)
  }

  function additionalHeaderDisplay() {
    if (!entry) {
      return undefined
    }
    if (entry.kind === EntryKind.MIRRORED_MODEL) {
      return (
        <Alert severity='info' sx={{ my: 2 }}>
          <Typography>Este é um modelo espelhado; algumas seções serão somente leitura.</Typography>
          <SourceModelIdField entry={entry} mutateEntry={mutateEntry} />
        </Alert>
      )
    } else if (entry.kind === EntryKind.UNTRUSTED_MODEL) {
      return <MessageAlert message={'Este é um modelo não confiável.'} severity='warning' />
    } else {
      return undefined
    }
  }

  const error = MultipleErrorWrapper(`Não foi possível carregar a página do modelo`, {
    isEntryError,
  })
  if (error) {
    return error
  }

  return (
    <>
      <Title text={entry ? entry.name : t('loading')} />
      {!entry || isEntryLoading ? (
        <Loading />
      ) : (
        <PageWithTabs
          title={entry.name}
          subheading={`ID: ${entry.id}`}
          additionalInfo={entry.description}
          tabs={tabs}
          displayActionButton={entry.card !== undefined && entry.kind !== EntryKind.UNTRUSTED_MODEL}
          actionButtonTitle={t('requestAccess')}
          actionButtonOnClick={requestAccess}
          requiredUrlParams={{ modelId: entry.id }}
          titleToCopy={entry.name}
          subheadingToCopy={entry.id}
          additionalHeaderDisplay={additionalHeaderDisplay()}
        />
      )}
    </>
  )
}
