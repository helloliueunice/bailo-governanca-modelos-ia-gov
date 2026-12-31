import BugReportIcon from '@mui/icons-material/BugReport'
import ContactSupportIcon from '@mui/icons-material/ContactSupport'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { Accordion, AccordionDetails, AccordionSummary, Container, Paper, Stack } from '@mui/material'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useContext } from 'react'
import MarkdownDisplay from 'src/common/MarkdownDisplay'
import Title from 'src/common/Title'
import UiConfigContext from 'src/contexts/uiConfigContext'
import { faqCategories, faqItems } from 'src/help/troubleshootingFaq'
import { t } from 'src/i18n'

export default function Help() {
  const uiConfig = useContext(UiConfigContext)

  return (
    <Container maxWidth='xl' sx={{ pb: 2 }}>
      <Title text={t('help')} />
      <Paper sx={{ mt: 2, py: 3, px: 3 }}>
        <Typography variant='h4' component='h2' color='primary'>
          {t('faqTitle')}
        </Typography>
        <Typography sx={{ pt: 0.5, pb: 2 }} color='text.secondary'>
          {t('faqSubtitle')}
        </Typography>
        {faqCategories.map((category) => (
          <Box key={category} sx={{ pb: 2 }}>
            <Typography variant='h6' component='h3' sx={{ fontWeight: 'bold', pb: 1 }}>
              {category}
            </Typography>
            {faqItems
              .filter((item) => item.category === category)
              .map((item) => (
                <Accordion
                  key={item.question}
                  disableGutters
                  variant='outlined'
                  slotProps={{ heading: { component: 'h4' } }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    sx={{
                      px: 2,
                      '& .MuiAccordionSummary-content': { my: 1.5 },
                      '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
                    }}
                  >
                    <Typography sx={{ fontWeight: 'bold' }}>{item.question}</Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2, pt: 0 }}>
                    <MarkdownDisplay>{item.answer}</MarkdownDisplay>
                  </AccordionDetails>
                </Accordion>
              ))}
          </Box>
        ))}
      </Paper>
      <Box sx={{ mt: 2, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Paper variant='outlined' sx={{ p: 3, bgcolor: 'action.hover' }}>
          <Stack spacing={1} sx={{ alignItems: 'flex-start' }}>
            <BugReportIcon color='primary' sx={{ fontSize: 40 }} />
            <Typography variant='h5' component='h2' color='primary'>
              Relatos de problemas
            </Typography>
            <Typography color='text.secondary' sx={{ pb: 1 }}>
              Relate problemas do Bailo à equipe de suporte.
            </Typography>
            <Button variant='contained' href={uiConfig.issues?.supportHref}>
              Abrir chamado
            </Button>
          </Stack>
        </Paper>
        <Paper variant='outlined' sx={{ p: 3, bgcolor: 'action.hover' }}>
          <Stack spacing={1} sx={{ alignItems: 'flex-start' }}>
            <ContactSupportIcon color='primary' sx={{ fontSize: 40 }} />
            <Typography variant='h5' component='h2' color='primary'>
              Fale conosco
            </Typography>
            <Typography color='text.secondary' sx={{ pb: 1 }}>
              Entre em contato com a equipe para uma consulta geral.
            </Typography>
            <Button variant='contained' href={uiConfig.issues?.contactHref}>
              Contatar equipe
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Container>
  )
}
