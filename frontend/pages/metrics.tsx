import { useContext } from 'react'
import Forbidden from 'src/common/Forbidden'
import PageWithTabs from 'src/common/PageWithTabs'
import Title from 'src/common/Title'
import CurrentUserContext from 'src/contexts/currentUserContext'
import { t } from 'src/i18n'
import DeploymentAssessmentMetrics from 'src/metrics/DeploymentAssessmentMetrics'
import EntryMetrics from 'src/metrics/EntryMetrics'
import OverviewMetrics from 'src/metrics/OverviewMetrics'
import PolicyMetrics from 'src/metrics/PolicyMetrics'
import { hasSystemRole, PageRequiredRoles } from 'utils/roles'

export default function Metrics() {
  const currentUser = useContext(CurrentUserContext)

  const tabs = [
    {
      title: t('overview'),
      path: 'overview',
      view: <OverviewMetrics />,
    },
    {
      title: t('policy'),
      path: 'policy',
      view: <PolicyMetrics />,
    },
    {
      title: t('entries'),
      path: 'entries',
      view: <EntryMetrics />,
    },
    {
      title: t('deploymentAssessments'),
      path: 'deployment-assessments',
      view: <DeploymentAssessmentMetrics />,
    },
  ]

  if (!hasSystemRole(currentUser, PageRequiredRoles.metrics)) {
    return <Forbidden errorMessage='Somente usuários com o papel de conformidade podem ver as métricas.' />
  }

  return (
    <>
      <Title text={t('metrics')} />
      <PageWithTabs title={t('metrics')} tabs={tabs} />
    </>
  )
}
