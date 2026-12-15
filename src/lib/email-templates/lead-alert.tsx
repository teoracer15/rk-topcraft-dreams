import { Body, Button, Container, Head, Heading, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

// Internal alert only. It must never carry enquiry details (name, email, message).
const DATABASE_URL = 'https://lovable.dev/projects/bb603b99-98dc-48cd-970b-b5505c2c7b4a'

interface Props {
  receivedAt?: string
}

const LeadAlertEmail = ({ receivedAt }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>A new enquiry was submitted on the RK Topcraft website.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>RK Topcraft</Text>
        <Heading style={heading}>New website enquiry</Heading>
        <Text style={text}>A new enquiry was saved from the website contact form.</Text>
        <Text style={text}>
          <strong>Time:</strong> {receivedAt ?? 'See the database for the exact time'}
        </Text>
        <Text style={text}>
          For privacy, the details are not included in this email. Sign in to Lovable and open the
          project database (Cloud → Database → leads) to read the enquiry.
        </Text>
        <Button href={DATABASE_URL} style={button}>
          Open the database
        </Button>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: LeadAlertEmail,
  subject: 'RK Topcraft — New website enquiry',
  displayName: 'New enquiry alert (internal)',
  previewData: { receivedAt: '15 Dec 2026, 12:19 UTC' },
  to: 'rktopcraft@gmail.com',
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { padding: '28px 25px', maxWidth: '520px' }
const eyebrow = {
  color: '#C5A059',
  fontSize: '12px',
  letterSpacing: '2px',
  textTransform: 'uppercase' as const,
  margin: '0 0 8px',
}
const heading = { color: '#141B2D', fontSize: '24px', fontWeight: 'bold' as const, margin: '0 0 20px' }
const text = { color: '#3a4152', fontSize: '15px', lineHeight: '1.6', margin: '0 0 16px' }
const button = {
  backgroundColor: '#141B2D',
  color: '#ffffff',
  fontSize: '14px',
  padding: '12px 22px',
  borderRadius: '2px',
  textDecoration: 'none',
}
