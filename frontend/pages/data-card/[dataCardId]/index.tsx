import { useGetEntry } from 'actions/entry'
import { useRouter } from 'next/router'
import { useContext, useMemo } from 'react'
import Loading from 'src/common/Loading'
import PageWithTabs, { type PageTab } from 'src/common/PageWithTabs'
import Title from 'src/common/Title'
import UserPermissionsContext from 'src/contexts/userPermissionsContext'
import Overview from 'src/entry/Overview'
import Settings from 'src/entry/settings/Settings'
import MultipleErrorWrapper from 'src/errors/MultipleErrorWrapper'
import { t } from 'src/i18n'
import { EntryKind } from 'types/types'

export default function DataCard() {
  const router = useRouter()
  const { dataCardId }: { dataCardId?: string } = router.query
  const {
    entry: dataCard,
    isEntryLoading: isDataCardLoading,
    isEntryError: isDataCardError,
    mutateEntry: mutateEntry,
  } = useGetEntry(dataCardId, EntryKind.DATA_CARD)

  const { userPermissions } = useContext(UserPermissionsContext)

  const settingsPermission = useMemo(() => userPermissions['editEntry'], [userPermissions])

  const tabs: PageTab[] = useMemo(
    () =>
      dataCard
        ? [
            {
              title: t('overview'),
              path: 'overview',
              view: <Overview entry={dataCard} mutateEntry={mutateEntry} />,
            },
            {
              title: t('settings'),
              path: 'settings',
              disabled: !settingsPermission.hasPermission,
              disabledText: settingsPermission.info,
              view: <Settings entry={dataCard} mutateEntry={mutateEntry} />,
            },
          ]
        : [],
    [dataCard, mutateEntry, settingsPermission.hasPermission, settingsPermission.info],
  )

  const error = MultipleErrorWrapper(`Não foi possível carregar a página da ficha de dados`, {
    isDataCardError,
  })
  if (error) {
    return error
  }

  return (
    <>
      <Title text={dataCard ? dataCard.name : t('loading')} />
      {!dataCard || isDataCardLoading ? (
        <Loading />
      ) : (
        <PageWithTabs
          title={dataCard.name}
          additionalInfo={dataCard.description}
          subheading={`ID: ${dataCard.id}`}
          tabs={tabs}
          requiredUrlParams={{ dataCardId: dataCard.id }}
          titleToCopy={dataCard.name}
          subheadingToCopy={dataCard.id}
        />
      )}
    </>
  )
}
