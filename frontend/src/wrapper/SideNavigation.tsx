import AccessibilityNew from '@mui/icons-material/AccessibilityNew'
import AdminPanelSettings from '@mui/icons-material/AdminPanelSettings'
import ContactSupportIcon from '@mui/icons-material/ContactSupport'
import DashboardIcon from '@mui/icons-material/Dashboard'
import DescriptionIcon from '@mui/icons-material/Description'
import Equalizer from '@mui/icons-material/Equalizer'
import FactCheckIcon from '@mui/icons-material/FactCheck'
import KeyboardDoubleArrowLeft from '@mui/icons-material/KeyboardDoubleArrowLeft'
import KeyboardDoubleArrowRight from '@mui/icons-material/KeyboardDoubleArrowRight'
import LinkIcon from '@mui/icons-material/Link'
import ListAltIcon from '@mui/icons-material/ListAlt'
import { Divider, List, ListItem, ListItemButton, ListItemIcon, Stack, Toolbar, useMediaQuery } from '@mui/material'
import MuiDrawer from '@mui/material/Drawer'
import { styled, useTheme } from '@mui/material/styles'
import { useHeadReviewRequestsForUser } from 'actions/review'
import { type CSSProperties, useEffect, useState } from 'react'
import PythonIcon from 'src/common/PythonIcon'
import { t } from 'src/i18n'
import { NavMenuItem } from 'src/wrapper/NavMenuItem'
import { ReviewKind } from 'types/types'
import { PageRequiredRoles } from 'utils/roles'

const StyledList = styled(List)(({ theme }) => ({
  paddingTop: 0,
  paddingBottom: 0,
  '&, & .MuiListItemIcon-root': {
    color: theme.palette.primary.main,
  },
  '&& .Mui-selected, && .Mui-selected:hover': {
    '&, & .MuiListItemIcon-root': {
      color: theme.palette.secondary.main,
    },
  },
}))

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(({ theme }) => ({
  '& .MuiDrawer-paper': {
    position: 'fixed',
    whiteSpace: 'nowrap',
    width: 'max-content',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    boxSizing: 'border-box',
  },
  variants: [
    {
      props: ({ open }) => !open,
      style: {
        '& .MuiDrawer-paper': {
          overflowX: 'hidden',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          width: '60px',
        },
      },
    },
  ],
}))

export interface SideNavigationProps {
  page: string
  bannerVisible: boolean
  toggleDrawer: () => void
  drawerOpen?: boolean
  pageTopStyling?: CSSProperties
}

export default function SideNavigation({
  page,
  bannerVisible,
  toggleDrawer,
  drawerOpen = false,
  pageTopStyling = {},
}: SideNavigationProps) {
  const [reviewCount, setReviewCount] = useState(0)
  // The review count is only used for the badge, so loading and errors don't block or replace the navigation.
  const { reviewCountHeader } = useHeadReviewRequestsForUser({
    open: true,
    kinds: [ReviewKind.RELEASE, ReviewKind.ACCESS],
  })

  const theme = useTheme()
  const isSmOrLarger = useMediaQuery(theme.breakpoints.up('sm'))

  useEffect(() => {
    setReviewCount(reviewCountHeader)
  }, [reviewCountHeader])

  return (
    <>
      {(isSmOrLarger || drawerOpen) && (
        <Drawer sx={pageTopStyling} variant='permanent' open={drawerOpen}>
          <Toolbar
            sx={(theme) => ({
              marginTop: bannerVisible ? 4 : 0,
              alignItems: 'center',
              justifyContent: 'flex-end',
              px: [1],
              borderBottom: `1px solid ${theme.palette.divider}`,
            })}
          />
          {drawerOpen !== undefined && (
            <Stack
              sx={{
                justifyContent: 'space-between',
                height: '100%',
              }}
            >
              <StyledList>
                <NavMenuItem
                  href='/'
                  selectedPage={page}
                  primaryText={t('marketplace')}
                  drawerOpen={drawerOpen}
                  menuPage=''
                  title={t('marketplace')}
                  icon={<DashboardIcon />}
                />
                <NavMenuItem
                  href='/review'
                  selectedPage={page}
                  primaryText={t('reviews')}
                  drawerOpen={drawerOpen}
                  menuPage='review'
                  title={t('review')}
                  icon={<ListAltIcon />}
                  badgeCount={reviewCount}
                />
                <NavMenuItem
                  href='/deployment-assessments'
                  selectedPage={page}
                  primaryText={t('deploymentAssessments')}
                  drawerOpen={drawerOpen}
                  menuPage='deployment-assessments'
                  title={t('deploymentAssessments')}
                  icon={<FactCheckIcon />}
                  isNew
                />
                <Divider aria-hidden='true' />
                <NavMenuItem
                  href='/api/docs'
                  selectedPage={page}
                  primaryText='API'
                  drawerOpen={drawerOpen}
                  menuPage='api'
                  title='API'
                  icon={<LinkIcon />}
                  openLinkInNewTab
                />
                <NavMenuItem
                  href='/docs'
                  selectedPage={page}
                  primaryText={t('userDocs')}
                  drawerOpen={drawerOpen}
                  menuPage='userDocs'
                  title={t('userDocs')}
                  icon={<DescriptionIcon />}
                  openLinkInNewTab
                />
                <NavMenuItem
                  href='/docs/python/index.html'
                  selectedPage={page}
                  primaryText={t('pythonClientDocs')}
                  drawerOpen={drawerOpen}
                  menuPage='pythonDocs'
                  title={t('pythonClientDocs')}
                  icon={<PythonIcon />}
                  openLinkInNewTab
                />
                <Divider aria-hidden='true' />
                <NavMenuItem
                  href='/admin'
                  selectedPage={page}
                  primaryText={t('adminPanel')}
                  drawerOpen={drawerOpen}
                  menuPage='admin'
                  title={t('adminPanel')}
                  icon={<AdminPanelSettings />}
                  requiredRole={PageRequiredRoles.admin}
                />
                <NavMenuItem
                  href='/metrics'
                  selectedPage={page}
                  primaryText={t('metrics')}
                  drawerOpen={drawerOpen}
                  menuPage='metrics'
                  title={t('metrics')}
                  icon={<Equalizer />}
                  requiredRole={PageRequiredRoles.metrics}
                />
              </StyledList>
              <StyledList>
                <Divider aria-hidden='true' />
                <NavMenuItem
                  href='/help'
                  selectedPage={page}
                  primaryText={t('support')}
                  drawerOpen={drawerOpen}
                  menuPage='help'
                  title={t('help')}
                  icon={<ContactSupportIcon />}
                />
                <NavMenuItem
                  href='/accessibility/statement'
                  selectedPage={page}
                  primaryText={t('accessibility')}
                  drawerOpen={drawerOpen}
                  menuPage='accessibility'
                  title={t('accessibility')}
                  icon={<AccessibilityNew />}
                />
                <Divider aria-hidden='true' />
                <ListItem disablePadding>
                  <ListItemButton aria-label='alternar expansão do menu lateral' onClick={toggleDrawer} sx={{ py: 2 }}>
                    <ListItemIcon>
                      {drawerOpen ? <KeyboardDoubleArrowLeft /> : <KeyboardDoubleArrowRight />}
                    </ListItemIcon>
                  </ListItemButton>
                </ListItem>
              </StyledList>
            </Stack>
          )}
        </Drawer>
      )}
    </>
  )
}
