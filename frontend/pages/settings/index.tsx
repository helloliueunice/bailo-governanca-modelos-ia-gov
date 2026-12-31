import { useContext, useMemo } from 'react'
import PageWithTabs from 'src/common/PageWithTabs'
import Title from 'src/common/Title'
import CurrentUserContext from 'src/contexts/currentUserContext'
import { t } from 'src/i18n'
import AuthenticationTab from 'src/settings/authentication/AuthenticationTab'
import ProfileTab from 'src/settings/ProfileTab'

export default function Settings() {
  const currentUser = useContext(CurrentUserContext)

  const tabs = useMemo(
    () => [
      { title: t('profile'), path: 'profile', view: <ProfileTab user={currentUser} /> },
      { title: t('authentication'), path: 'authentication', view: <AuthenticationTab /> },
    ],
    [currentUser],
  )

  return (
    <>
      <Title text={t('settings')} />
      <PageWithTabs title={t('settings')} tabs={tabs} />
    </>
  )
}
