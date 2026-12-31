import { useMemo } from 'react'
import PageWithTabs from 'src/common/PageWithTabs'
import Title from 'src/common/Title'
import { t } from 'src/i18n'
import ReviewsListContainer from 'src/reviews/ReviewsListContainer'
import { ReviewListStatus } from 'types/types'

export default function Review() {
  const tabs = useMemo(
    () => [
      { title: t('yourOpenReviews'), path: 'open', view: <ReviewsListContainer status={ReviewListStatus.OPEN} /> },
      {
        title: t('yourArchivedReviews'),
        path: 'archived',
        view: <ReviewsListContainer status={ReviewListStatus.ARCHIVED} />,
      },
    ],
    [],
  )

  return (
    <>
      <Title text={t('review')} />
      <PageWithTabs title={t('yourReviews')} tabs={tabs} />
    </>
  )
}
