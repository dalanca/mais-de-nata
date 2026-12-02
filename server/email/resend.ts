import { Resend } from 'resend'

const apiKey = process.env.RESEND_API_KEY

if (!apiKey) {
  throw new Error('RESEND_API_KEY is not configured')
}

export const resend = new Resend(apiKey)

export const EMAIL_FROM =
  'Mais de Nata <orders@maisdenata.com>'

export const EMAIL_REPLY_TO =
  'orders@maisdenata.com'

export const WHOLESALE_ORDER_BCC_EMAIL =
  process.env.WHOLESALE_ORDER_BCC_EMAIL ||
  'orders@maisdenata.com'

export const ADMIN_NOTIFICATION_EMAIL =
  process.env.ADMIN_NOTIFICATION_EMAIL ||
  'admin@maisdenata.com'